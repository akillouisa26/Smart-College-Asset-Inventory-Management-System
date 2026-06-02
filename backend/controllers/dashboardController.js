const Asset = require("../models/Asset");
const Request = require("../models/Request");

const getDashboard = async (req, res) => {
  try {
    const statusAggregation = await Asset.aggregate([
      {
        $group: {
          _id: "$status",
          totalQuantity: { $sum: "$quantity" },
        },
      },
    ]),
    statusMap = {
      Available: 0,
      Issued: 0,
      Damaged: 0,
    };

    statusAggregation.forEach((item) => {
      if (statusMap.hasOwnProperty(item._id)) {
        statusMap[item._id] = item.totalQuantity;
      }
    });

    const totalAssets = statusMap.Available + statusMap.Issued + statusMap.Damaged;
    const issuedAssets = statusMap.Issued;
    const damagedAssets = statusMap.Damaged;
    const availableAssets = statusMap.Available;
    const pendingRequests = await Request.countDocuments({ status: "Pending" });

    const assetStatusOverview = {
      available: totalAssets ? Math.round((availableAssets / totalAssets) * 100) : 0,
      issued: totalAssets ? Math.round((issuedAssets / totalAssets) * 100) : 0,
      damaged: totalAssets ? Math.round((damagedAssets / totalAssets) * 100) : 0,
    };

    const recentRequests = await Request.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();

    return res.json({
      totalAssets,
      issuedAssets,
      pendingRequests,
      damagedAssets,
      assetStatusOverview,
      recentRequests,
    });
  } catch (error) {
    console.error("Dashboard controller error:", error);
    return res.status(500).json({
      message: "Unable to fetch dashboard data",
      error: error.message,
    });
  }
};

module.exports = {
  getDashboard,
};
