function Log({logs}){
    return (
      <section id="log">
        <h3> Battle Log</h3>
        <ul>
          {logs.map((log, index) => (
            <li
              key={index}
              className={`${log.isPlayer ? "log--player" : "log--monster"} ${log.isDamage ? "log--damage" : "log--heal"}`}
            >
              <strong>{log.isPlayer ? "Player" : "Monster"} </strong>
                {log.text}
            </li>
          ))}
        </ul>
      </section>
    );
}

export default Log;