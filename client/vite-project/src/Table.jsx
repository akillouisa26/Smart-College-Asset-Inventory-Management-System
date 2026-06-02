import React from 'react'
import './Table.css'

function Table() {
  return (
    <div class="table-box">
        <h2>Recent Requests</h2>
         <table>
          <thead>
            <tr>
              <th>Requested By</th>
              <th>Asset</th>
              <th>Department</th>
              <th>Qty</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Austin</td>
              <td>Monitor</td>
              <td>ECC Lab</td>
              <td>1</td>
              <td class="pending">Pending</td>
            </tr>

            <tr>
              <td>Kevin</td>
              <td>Projector</td>
              <td>SCC Lab</td>
              <td>1</td>
              <td class="approved">Approved</td>
            </tr>

            <tr>
              <td>Thayanecy</td>
              <td>Laptop Keyboard</td>
              <td>CS Department</td>
              <td>2</td>
              <td class="rejected">Rejected</td>
            </tr>

            <tr>
              <td>Sathish</td>
              <td>Speaker</td>
              <td>MBA Department</td>
              <td>1</td>
              <td class="issued">Issued</td>
            </tr>
          </tbody>
        </table>

    </div>
  )
}

export default Table