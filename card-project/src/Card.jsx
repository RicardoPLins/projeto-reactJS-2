import profilePic from './assets/foto-lattes.gif'
function Card(){
    return(
        <div className="card">
            <img className="card-image" src={profilePic} alt="profile picture" />
            <h2 className="card-title">Ricardo Lins</h2>
            <p className="card-text">I'm Msc. Student Cien. Comp.</p>

        </div>

    );
}

export default Card