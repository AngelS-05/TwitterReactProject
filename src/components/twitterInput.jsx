import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';

const TwitterInput = () =>{
    return (
        <>
            <div className="tw-inputContainer">
                <i className='tw-inputButton'><FontAwesomeIcon icon={faMagnifyingGlass} /></i>
                <input type="search" placeholder="Buscar" className='tw-input' />
            </div>
        </>
    )
}

export default TwitterInput;