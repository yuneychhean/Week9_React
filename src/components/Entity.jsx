function Entity({ name, health}){
    const clampedHealth = Math.max(0, Math.min(100, health));
    return(
        <div className="container">
            <h2>{name}</h2>
            <div className="healthbar">
                <div className="healthbar__value" style={{width: clampedHealth + "%" }}> </div>
            </div>
            <p>{clampedHealth}</p>
        </div>

    );
}
export default Entity;