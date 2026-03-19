import React from "react";
import { useState } from "react";
import Entity from "./Entity";
import GameOver from "./GameOver";
import Log from "./Log";


const ATTACK_DAMAGE = { min: 5, max: 15 };
const SPECIAL_DAMAGE = { min: 10, max: 25 };
const MONSTER_DAMAGE = { min: 8, max: 18 };
const HEAL_AMOUNT = { min: 8, max: 20 };


// ----------------------------------------------------------------------------------------------------------
// HELPER FUNCTIONS
// ----------------------------------------------------------------------------------------------------------

// Generate a random values in the range {min, max}
function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Create an attack log
function createLogAttack(isPlayer, damage) {
  return {
    isPlayer: isPlayer,
    isDamage: true,
    text: ` takes ${damage} damages`,
  };
}

// Create a healing log
function createLogHeal(healing) {
  return {
    isPlayer: true,
    isDamage: false,
    text: ` heal ${healing} life points`,
  };
}

function Game() {
  // ----------------------------------------------------------------------------------------------------------
  // STATES & VARIABLES
  // ----------------------------------------------------------------------------------------------------------

  const [playerHealth, setPlayerHealth] = useState(100);
  const [monsterHealth, setMonsterHealth] = useState(100);
  const [turn, setTurn] = useState(0);
  const [logs, setLogs] = useState([]);
  const [gameOver, setGameOver] = useState(false);

  // Game over message
  const gameOverTitle =
    playerHealth <= 0 && monsterHealth <= 0
      ? "It's a DRAW!"
      : playerHealth <= 0
        ? "You LOST!"
        : "You WON!";

  // Special attack available every 3 turns
  const isSpecialAvailable = turn > 0 && turn % 3 === 0;
  // ----------------------------------------------------------------------------------------------------------
  // BUTTONS EVENT FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------

  function applyDamage(playerDelta, monsterDelta) {
    const newPlayer = Math.max(0, Math.min(100, playerHealth + playerDelta));
    const newMonster = Math.max(0, Math.min(100, monsterHealth + monsterDelta));
    setPlayerHealth(newPlayer);
    setMonsterHealth(newMonster);
    if (newPlayer <= 0 || newMonster <= 0) setGameOver(true);
  }

  function handleAttack() {
    const myHit = getRandomValue(ATTACK_DAMAGE.min, ATTACK_DAMAGE.max);
    const monsterHit = getRandomValue(MONSTER_DAMAGE.min, MONSTER_DAMAGE.max);
    setLogs((prev) => [
      createLogAttack(false, myHit),
      createLogAttack(true, monsterHit),
      ...prev,
    ]);
    applyDamage(-monsterHit, -myHit);
    setTurn((t) => t + 1);
  }

  function handleSpecialAttack() {
    if (!isSpecialAvailable) return;
    const myHit = getRandomValue(SPECIAL_DAMAGE.min, SPECIAL_DAMAGE.max);
    const monsterHit = getRandomValue(MONSTER_DAMAGE.min, MONSTER_DAMAGE.max);
    setLogs((prev) => [
      createLogAttack(false, myHit),
      createLogAttack(true, monsterHit),
      ...prev,
    ]);
    applyDamage(-monsterHit, -myHit);
    setTurn((t) => t + 1);
  }

  function handleHeal() {
    const heal = getRandomValue(HEAL_AMOUNT.min, HEAL_AMOUNT.max);
    const monsterHit = getRandomValue(MONSTER_DAMAGE.min, MONSTER_DAMAGE.max);
    setLogs((prev) => [
      createLogHeal(heal),
      createLogAttack(true, monsterHit),
      ...prev,
    ]);
    applyDamage(heal - monsterHit, 0);
    setTurn((t) => t + 1);
  }

  function handleSurrender() {
    setPlayerHealth(0);
    setGameOver(true);
  }

  function handleRestart() {
    setPlayerHealth(100);
    setMonsterHealth(100);
    setTurn(0);
    setLogs([]);
    setGameOver(false);
  }
  // ----------------------------------------------------------------------------------------------------------
  // JSX FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------

  // ----------------------------------------------------------------------------------------------------------
  // MAIN  TEMPLATE
  // ----------------------------------------------------------------------------------------------------------
  return (
    <>
      <section>
        <Entity health={monsterHealth} name="Monster" />
        <Entity health={playerHealth} name="Player" />
      </section>

      {gameOver && (
        <GameOver title={gameOverTitle} restartGame={handleRestart} />
      )}

      {!gameOver && (
        <section id="controls">
          <button onClick={handleAttack}> Attack</button>
          <button onClick={handleSpecialAttack} disabled={!isSpecialAvailable}>
            Special Attack
          </button>
          <button onClick={handleHeal}> Heal</button>
          <button onClick={handleSurrender}> Surrender</button>
        </section>
      )}

      {logs.length > 0 && <Log logs={logs} />}
    </>
  );
}

export default Game;
