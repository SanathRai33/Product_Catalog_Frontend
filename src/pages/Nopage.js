
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLeaf, faArrowLeft, faHouse } from '@fortawesome/free-solid-svg-icons';
import './Nopage.css';

const Nopage = () => {
    const navigate = useNavigate();

    return (
        <main className="not-found-page">
            <div className="not-found-content">
                <div className="not-found-icon">
                    <FontAwesomeIcon icon={faLeaf} />
                </div>

                <span className="not-found-label">OOPS! PAGE NOT FOUND</span>

                <h1>404</h1>

                <h2>Looks like you've wandered off the path.</h2>

                <p>
                    The page you're looking for doesn't exist or may have
                    been moved. Let's guide you back to something natural.
                </p>

                <button
                    className="not-found-button"
                    onClick={() => navigate('/')}
                >
                    <FontAwesomeIcon icon={faHouse} />
                    Back to Home
                </button>

                <button
                    className="not-found-back"
                    onClick={() => navigate(-1)}
                >
                    <FontAwesomeIcon icon={faArrowLeft} />
                    Go Back
                </button>
            </div>

            <div className="not-found-decoration decoration-one" />
            <div className="not-found-decoration decoration-two" />
        </main>
    );
};

export default Nopage;
