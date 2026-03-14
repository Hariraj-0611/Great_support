import React from 'react';

const CommitteeTable = ({ title, data, onChange }) => {
  return (
    <div className="form-section">
      <h3>{title}</h3>
      <div className="form-row">
        <div className="form-group">
          <label>No. Of Members</label>
          <input
            type="number"
            placeholder="Enter the number of members"
            value={data.members}
            onChange={(e) => onChange('members', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Workers</label>
          <input
            type="number"
            placeholder="Enter the number of workers"
            value={data.workers}
            onChange={(e) => onChange('workers', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Management</label>
          <input
            type="number"
            placeholder="Enter the number of management"
            value={data.management}
            onChange={(e) => onChange('management', e.target.value)}
          />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Date 1</label>
          <input
            type="date"
            placeholder="Enter the date 1"
            value={data.date1}
            onChange={(e) => onChange('date1', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Date 2</label>
          <input
            type="date"
            placeholder="Enter the date 2"
            value={data.date2}
            onChange={(e) => onChange('date2', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Date 3</label>
          <input
            type="date"
            placeholder="Enter the date 3"
            value={data.date3}
            onChange={(e) => onChange('date3', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default CommitteeTable;