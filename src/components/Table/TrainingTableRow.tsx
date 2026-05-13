import type { StepsType } from '../Steps';

export type TableRowHandlers = {
  handleEditButtonClick: (selectedItem: StepsType) => void;
  handleDeleteButtonClick: (selectedItem: StepsType) => void;
};

type TableRowProps = TableRowHandlers & {
  rowData: StepsType;
};

const TrainingTableRow = ({
  rowData,
  handleEditButtonClick,
  handleDeleteButtonClick,
}: TableRowProps) => {
  return (
    <div className="table-row">
      <span className="table-cell">{rowData.date}</span>
      <span className="table-cell">{rowData.distance}</span>
      <div className="table-cell">
        <button
          className="edit-button"
          type="button"
          onClick={(e) => {
            e.preventDefault();
            handleEditButtonClick(rowData);
          }}
        >✎
        </button>
        <button
          className="delete-button"
          type="button"
          onClick={(e) => {
            e.preventDefault();
            handleDeleteButtonClick(rowData);
          }}
        >✘
        </button>
      </div>
    </div>
  );
};

export default TrainingTableRow;