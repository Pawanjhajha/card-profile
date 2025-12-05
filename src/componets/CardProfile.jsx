import './card.css'
import pawanImage from '../assests/image/pawan.jpg';
import { Link } from 'react-router-dom';
import FaIcon from './FaceBook'
import TwitterIcon from './Twitter';
import InstagramIcon from './Instagram';
let CardProfile = () => {
    return (
        <div className='card-profile'>
            <div className='image'>
                <img src={pawanImage} alt="this is image" className='profile-image' />
            </div>
            <div className='text-data'>
                <span className='name'>
                    Pawan Kumar
                </span>
                <span className='job'>Node  & Python Developer</span>
            </div>
            <div className='media-buttons'>
                <Link to='#' className='link'>
                    <FaIcon />
                </Link>
                <Link to='#' className='link'>
                    <TwitterIcon />
                </Link>
                <Link to='#' className='link'>
                    <InstagramIcon />
                </Link>
            </div>
            <div className='buttons'>
                <button className='button'>Subscribe</button>
                <button className='button'>Message</button>
            </div>
            <div className='analytics'>
                <div className='data'>
                    <span className='number'>60k</span>
                </div>
                <div className='data'>
                    <span className='number'>20k</span>
                </div>
                <div className='data'>
                    <span className='number'>12k</span>
                </div>
            </div>
        </div>
    )
}
export default CardProfile;