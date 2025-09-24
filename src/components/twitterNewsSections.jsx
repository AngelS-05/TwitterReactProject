import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEllipsis } from '@fortawesome/free-solid-svg-icons';

const TwitterNewsSections = () => {
    return (
        <>
            <div className='tw-newsSections'>
                <div className='tw-newSection-Types'><a>Policia</a> <a> Tendencias</a> <i><FontAwesomeIcon icon={faEllipsis} /></i> </div>
                <strong className='tw-newSection-New'>Trump</strong>
                <span className='tw-newSection-Publications'>2,18 M publicaciones</span>
            </div>
            
        </>
    );
}

export default TwitterNewsSections;