export default function Dropdown({ label, count, threshold, handleTimeEdit }) {
    return(
        <div className={`dropdown ${label}`}>
            <button className="dropbutton" title={`Select ${label}`} value={label.toLowerCase()}></button>
            <div className="dropdown-content">
                {[...Array(count).keys()].map((id) => {
                    var value;
                    if( id === 0 && label === 'Seconds' ) {
                        value = id;
                    } else {
                        value = id * threshold || threshold + 1;
                    }

                    return (
                        <button
                            className="numButton"
                            key={value}
                            value={value}
                            onClick={handleTimeEdit}
                        >
                        {String(id).padStart(2, '0')}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
