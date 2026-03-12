// ═══════════════════════════════════════════════════════════════════════════
//  RSx11 Bot — HaxBall Headless  |  Porto Alegre
//  Sistema baseado no Real Soccer Revolution bot (adaptado para RSx11)
//  🚩 Escanteio · 🥅 Tiro de Meta · ↔️ Lateral · ⚡ Powershot
//  ✅ Auto-Start · ⚖️  Auto-Balance
// ═══════════════════════════════════════════════════════════════════════════
"use strict";

const MAP = {"name":"HaxEleven RSx11 - HaxballPlanet.com","width":2250,"height":1170,"bg":{"type":"grass","width":2150,"height":1050,"kickOffRadius":2,"cornerRadius":4,"color":"29312E"},"vertexes":[{"x":0,"y":-335,"cGroup":["kick"]},{"x":0,"y":335,"cGroup":["kick"]},{"x":0,"y":-335,"cGroup":["kick"]},{"x":0,"y":335,"cGroup":["kick"]},{"x":-1150,"y":-675,"cMask":["c0"],"cGroup":["red","blue"]},{"x":-1150,"y":675,"cMask":["c0"],"cGroup":["red","blue"]},{"x":1150,"y":-675,"cMask":["c1"],"cGroup":["red","blue"]},{"x":1150,"y":675,"cMask":["c1"],"cGroup":["red","blue"]},{"x":1150,"y":-300,"cMask":["c1"],"cGroup":["red","blue"]},{"x":1150,"y":300,"cMask":["c1"],"cGroup":["red","blue"]},{"x":-1150,"y":-300,"cMask":["c0"],"cGroup":["kick"]},{"x":-1150,"y":300,"cMask":["c0"],"cGroup":["kick"]},{"x":-1900,"y":-665,"cMask":["c0"],"cGroup":["c0"]},{"x":-1900,"y":-675,"cGroup":["c0"]},{"x":-1900,"y":665,"cMask":["c0"],"cGroup":["c0"]},{"x":-1900,"y":675,"cGroup":["c0"]},{"x":1900,"y":-665,"cMask":["c1"],"cGroup":["c1"]},{"x":1900,"y":-675,"cGroup":["c1"]},{"x":1900,"y":665,"cMask":["c1"],"cGroup":["c1"]},{"x":1900,"y":675,"cGroup":["c1"]},{"x":-1635,"y":-350,"cGroup":["kick"]},{"x":-1635,"y":350,"cGroup":["kick"]},{"x":1635,"y":-350,"cGroup":["kick"]},{"x":1635,"y":350,"cGroup":["kick"]},{"x":-1635,"y":-350,"cGroup":["kick"]},{"x":-1900,"y":-350,"cGroup":["kick"]},{"x":-1635,"y":350,"cGroup":["kick"]},{"x":-1900,"y":350,"cGroup":["kick"]},{"x":1635,"y":-350,"cGroup":["kick"]},{"x":1900,"y":-350,"cGroup":["kick"]},{"x":1635,"y":350,"cGroup":["kick"]},{"x":1900,"y":350,"cGroup":["kick"]},{"x":1850,"y":1000,"cGroup":["kick"]},{"x":1900,"y":950,"cGroup":["kick"]},{"x":1850,"y":-1000,"cGroup":["kick"]},{"x":1900,"y":-950,"cGroup":["kick"]},{"x":-1850,"y":1000,"cGroup":["kick"]},{"x":-1900,"y":950,"cGroup":["kick"]},{"x":-1850,"y":-1000,"cGroup":["kick"]},{"x":-1900,"y":-950,"cGroup":["kick"]},{"x":-1900,"y":-172},{"x":-2008,"y":-172},{"x":-1900,"y":172},{"x":-2008,"y":172},{"x":-2008,"y":-172},{"x":-2008,"y":172},{"x":1900,"y":-172},{"x":2008,"y":-172},{"x":1900,"y":172},{"x":2008,"y":172},{"x":2008,"y":-172},{"x":2008,"y":172},{"x":-2008,"y":172},{"x":-2050,"y":200},{"x":-2008,"y":-172},{"x":-2050,"y":-200},{"x":2008,"y":172},{"x":2050,"y":200},{"x":2008,"y":-172},{"x":2050,"y":-200},{"x":0,"y":-335,"cMask":["red","blue"],"cGroup":["redKO","blueKO"]},{"x":0,"y":-1000,"cMask":["red","blue"],"cGroup":["redKO","blueKO"]},{"x":0,"y":-1000,"cMask":["red","blue"],"cGroup":["redKO","blueKO"]},{"x":0,"y":-1600,"cMask":["red","blue"],"cGroup":["redKO","blueKO"]},{"x":0,"y":335,"cMask":["red","blue"],"cGroup":["redKO","blueKO"]},{"x":0,"y":1000,"cMask":["red","blue"],"cGroup":["redKO","blueKO"]},{"x":0,"y":1000,"cMask":["red","blue"],"cGroup":["redKO","blueKO"]},{"x":0,"y":1600,"cMask":["red","blue"],"cGroup":["redKO","blueKO"]},{"x":1375,"y":2.5,"cGroup":["kick"]},{"x":1375,"y":-2.5,"cGroup":["kick"]},{"x":-1375,"y":2.5,"cGroup":["kick"]},{"x":-1375,"y":-2.5,"cGroup":["kick"]},{"x":-1900,"y":675,"cMask":["c0"]},{"x":-2300,"y":675,"cMask":["c0"],"cGroup":["c0"]},{"x":-1900,"y":-675,"cMask":["c0"]},{"x":-2300,"y":-675,"cMask":["c0"],"cGroup":["c0"]},{"x":1900,"y":675,"cMask":["c1"]},{"x":2300,"y":675,"cMask":["c1"],"cGroup":["c1"]},{"x":1900,"y":-675,"cMask":["c1"],"cGroup":["c1"]},{"x":2300,"y":-675,"cMask":["c1"],"cGroup":["c1"]},{"x":1900,"y":-1000,"cGroup":["kick"]},{"x":1900,"y":1000,"cGroup":["kick"]},{"x":-1900,"y":-1000,"cGroup":["kick"]},{"x":-1900,"y":1000,"cGroup":["kick"]},{"x":1885,"y":174,"cGroup":["c2"]},{"x":1885,"y":-174,"cGroup":["c2"]},{"x":-1885,"y":174,"cGroup":["c3"]},{"x":-1885,"y":-174,"cGroup":["c3"]},{"x":2150,"y":-1050,"cGroup":["kick"]},{"x":2150,"y":1050,"cGroup":["kick"]},{"x":-2150,"y":-1050,"cGroup":["kick"]},{"x":-2150,"y":1050,"cGroup":["kick"]},{"x":2152,"y":-1052,"cGroup":["kick"]},{"x":2152,"y":1052,"cGroup":["kick"]},{"x":-2152,"y":-1052,"cGroup":["kick"]},{"x":-2152,"y":1052,"cGroup":["kick"]}],"segments":[{"v0":0,"v1":1,"curve":180,"curveF":6.123233995736766e-17,"cMask":["red","blue"],"cGroup":["redKO","kick"],"color":"C7E6BD"},{"v0":3,"v1":2,"curve":180,"curveF":6.123233995736766e-17,"cMask":["red","blue"],"cGroup":["blueKO","kick"],"color":"C7E6BD"},{"v0":9,"v1":8,"curve":107,"curveF":0.7399610750284877,"cMask":["c1"],"color":"C7E6BD"},{"v0":10,"v1":11,"curve":107,"curveF":0.7399610750284877,"cMask":["c0"],"color":"C7E6BD"},{"v0":12,"v1":13,"vis":false,"cMask":["c0"],"color":"C7E6BD"},{"v0":14,"v1":15,"vis":false,"cMask":["c0"],"color":"C7E6BD"},{"v0":16,"v1":17,"vis":false,"cMask":["c1"],"color":"C7E6BD"},{"v0":18,"v1":19,"vis":false,"cMask":["c1"],"color":"C7E6BD"},{"v0":20,"v1":21,"cGroup":["kick"],"color":"C7E6BD"},{"v0":22,"v1":23,"cGroup":["kick"],"color":"C7E6BD"},{"v0":24,"v1":25,"cGroup":["kick"],"color":"C7E6BD"},{"v0":26,"v1":27,"cGroup":["kick"],"color":"C7E6BD"},{"v0":28,"v1":29,"cGroup":["kick"],"color":"C7E6BD"},{"v0":30,"v1":31,"cGroup":["kick"],"color":"C7E6BD"},{"v0":32,"v1":33,"curve":89.99999999999999,"curveF":1.0000000000000002,"cGroup":["kick"],"color":"C7E6BD"},{"v0":35,"v1":34,"curve":89.99999999999999,"curveF":1.0000000000000002,"cGroup":["kick"],"color":"C7E6BD"},{"v0":37,"v1":36,"curve":89.99999999999999,"curveF":1.0000000000000002,"cGroup":["kick"],"color":"C7E6BD"},{"v0":38,"v1":39,"curve":89.99999999999999,"curveF":1.0000000000000002,"cGroup":["kick"],"color":"C7E6BD"},{"v0":52,"v1":53,"color":"FFFFFF"},{"v0":54,"v1":55,"color":"FFFFFF"},{"v0":56,"v1":57,"color":"FFFFFF"},{"v0":58,"v1":59,"color":"FFFFFF"},{"v0":60,"v1":61,"cMask":["red","blue"],"cGroup":["redKO","blueKO"],"color":"C7E6BD"},{"v0":62,"v1":63,"vis":false,"cMask":["red","blue"],"cGroup":["redKO","blueKO"],"color":"transparent"},{"v0":64,"v1":65,"cMask":["red","blue"],"cGroup":["redKO","blueKO"],"color":"C1E7C0"},{"v0":66,"v1":67,"vis":false,"cMask":["red","blue"],"cGroup":["redKO","blueKO"],"color":"transparent"},{"v0":68,"v1":69,"curve":180,"curveF":6.123233995736766e-17,"cGroup":["kick"],"color":"C7E6BD"},{"v0":68,"v1":69,"curve":89.99999999999999,"curveF":1.0000000000000002,"cGroup":["kick"],"color":"C7E6BD"},{"v0":68,"v1":69,"cGroup":["kick"],"color":"C7E6BD"},{"v0":69,"v1":68,"curve":89.99999999999999,"curveF":1.0000000000000002,"cGroup":["kick"],"color":"C7E6BD"},{"v0":69,"v1":68,"curve":180,"curveF":6.123233995736766e-17,"cGroup":["kick"],"color":"C7E6BD"},{"v0":70,"v1":71,"curve":180,"curveF":6.123233995736766e-17,"cGroup":["kick"],"color":"C7E6BD"},{"v0":70,"v1":71,"curve":89.99999999999999,"curveF":1.0000000000000002,"cGroup":["kick"],"color":"C7E6BD"},{"v0":70,"v1":71,"cGroup":["kick"],"color":"C7E6BD"},{"v0":71,"v1":70,"curve":89.99999999999999,"curveF":1.0000000000000002,"cGroup":["kick"],"color":"C7E6BD"},{"v0":71,"v1":70,"curve":180,"curveF":6.123233995736766e-17,"cGroup":["kick"],"color":"C7E6BD"},{"v0":72,"v1":73,"vis":false,"cMask":["c0"],"color":"transparent"},{"v0":74,"v1":75,"vis":false,"cMask":["c0"],"color":"transparent"},{"v0":76,"v1":77,"vis":false,"cMask":["c1"],"color":"transparent"},{"v0":78,"v1":79,"vis":false,"cMask":["c1"],"color":"transparent"},{"v0":80,"v1":81,"cGroup":["kick"],"color":"C7E6BD"},{"v0":82,"v1":83,"cGroup":["kick"],"color":"C7E6BD"},{"v0":80,"v1":82,"cGroup":["kick"],"color":"C7E6BD"},{"v0":81,"v1":83,"cGroup":["kick"],"color":"C7E6BD"},{"v0":5,"v1":72,"cMask":["c0"],"color":"C7E6BD"},{"v0":4,"v1":74,"cMask":["c0"],"color":"C7E6BD"},{"v0":6,"v1":78,"cMask":["c1"],"color":"C7E6BD"},{"v0":7,"v1":76,"cMask":["c1"],"color":"C7E6BD"},{"v0":48,"v1":56,"bCoef":1.1,"cMask":["red","blue","ball"],"color":"FFFFFF"},{"v0":46,"v1":58,"color":"FFFFFF"},{"v0":58,"v1":56,"color":"FFFFFF"},{"v0":54,"v1":40,"color":"FFFFFF"},{"v0":52,"v1":42,"color":"FFFFFF"},{"v0":54,"v1":52,"color":"FFFFFF"},{"v0":6,"v1":8,"cMask":["c1"],"color":"C7E6BD"},{"v0":9,"v1":7,"cMask":["c1"],"color":"C7E6BD"},{"v0":8,"v1":9,"cGroup":["kick"],"color":"C7E6BD"},{"v0":5,"v1":11,"cMask":["c0"],"color":"C7E6BD"},{"v0":10,"v1":11,"cGroup":["kick"],"color":"C7E6BD"},{"v0":10,"v1":4,"cMask":["c0"],"color":"C7E6BD"},{"v0":84,"v1":85,"bCoef":0,"vis":false,"cMask":["c2"]},{"v0":86,"v1":87,"bCoef":0,"vis":false,"cMask":["c3"]},{"v0":88,"v1":89,"cGroup":["kick"],"color":"29312E"},{"v0":90,"v1":91,"cGroup":["kick"],"color":"29312E"},{"v0":88,"v1":90,"cGroup":["kick"],"color":"29312E"},{"v0":89,"v1":91,"cGroup":["kick"],"color":"29312E"},{"v0":92,"v1":93,"cGroup":["kick"],"color":"29312E"},{"v0":94,"v1":95,"cGroup":["kick"],"color":"29312E"},{"v0":92,"v1":94,"cGroup":["kick"],"color":"29312E"},{"v0":93,"v1":95,"cGroup":["kick"],"color":"29312E"}],"planes":[{"normal":[0,1],"dist":-1035,"bCoef":0,"cMask":["ball"]},{"normal":[0,-1],"dist":-1035,"bCoef":0,"cMask":["ball"]},{"normal":[-1,0],"dist":-2400,"bCoef":0,"cMask":["ball"]},{"normal":[1,0],"dist":-2400,"bCoef":0,"cMask":["ball"]},{"normal":[0,-1],"dist":-1170,"bCoef":0},{"normal":[0,1],"dist":-1450,"bCoef":0},{"normal":[1,0],"dist":-2250,"bCoef":0},{"normal":[-1,0],"dist":-2250,"bCoef":0},{"normal":[0,1],"dist":-1170,"bCoef":0}],"goals":[{"p0":[-1910,-170],"p1":[-1910,170],"team":"red"},{"p0":[1910,170],"p1":[1910,-170],"team":"blue"}],"discs":[{"radius":8.14,"bCoef":0.35,"invMass":1.65,"cGroup":["ball","kick","score"]},{"pos":[0,9999],"radius":50,"bCoef":0,"invMass":0,"color":"transparent","cMask":["red"],"cGroup":["ball","c2","c3"]},{"pos":[0,9999],"radius":17.5,"bCoef":0,"invMass":0,"color":"transparent","cMask":["red","blue"],"cGroup":["ball"]},{"pos":[-1900,-172],"radius":5,"bCoef":1.1,"invMass":0,"damping":0,"color":"131313","cMask":["red","blue","ball"],"cGroup":["wall"]},{"pos":[-1900,172],"radius":5,"bCoef":1.1,"invMass":0,"damping":0,"color":"131313","cMask":["red","blue","ball"],"cGroup":["wall"]},{"pos":[1900,172],"radius":5,"bCoef":1.1,"invMass":0,"damping":0,"color":"131313","cMask":["red","blue","ball"],"cGroup":["wall"]},{"pos":[1900,-172],"radius":5,"bCoef":1.1,"invMass":0,"damping":0,"color":"131313","cMask":["red","blue","ball"],"cGroup":["wall"]},{"pos":[-2050,200],"radius":5,"bCoef":1.1,"invMass":0,"damping":0,"color":"131313","cMask":["red","blue","ball"],"cGroup":["wall"]},{"pos":[2050,200],"radius":5,"bCoef":1.1,"invMass":0,"damping":0,"color":"131313","cMask":["red","blue","ball"],"cGroup":["wall"]},{"pos":[-2050,-200],"radius":5,"bCoef":1.1,"invMass":0,"damping":0,"color":"131313","cMask":["red","blue","ball"],"cGroup":["wall"]},{"pos":[2050,-200],"radius":5,"bCoef":1.1,"invMass":0,"damping":0,"color":"131313","cMask":["red","blue","ball"],"cGroup":["wall"]},{"pos":[-1900,1000],"radius":3,"bCoef":1,"invMass":0,"damping":0,"color":"F89123","cMask":["ball"],"cGroup":["wall"]},{"pos":[-1900,-1000],"radius":3,"bCoef":1,"invMass":0,"damping":0,"color":"F89123","cMask":["ball"],"cGroup":["wall"]},{"pos":[1900,1000],"radius":3,"bCoef":1,"invMass":0,"damping":0,"color":"F89123","cMask":["ball"],"cGroup":["wall"]},{"pos":[1900,-1000],"radius":3,"bCoef":1,"invMass":0,"damping":0,"color":"F89123","cMask":["ball"],"cGroup":["wall"]},{"pos":[-2008,-172],"radius":3,"bCoef":1.1,"invMass":0,"damping":0,"cMask":["red","blue","ball"],"cGroup":["wall"]},{"pos":[-2008,172],"radius":3,"bCoef":1.1,"invMass":0,"damping":0,"cMask":["red","blue","ball"],"cGroup":["wall"]},{"pos":[2008,172],"radius":3,"bCoef":1.1,"invMass":0,"damping":0,"cMask":["red","blue","ball"],"cGroup":["wall"]},{"pos":[2008,-172],"radius":3,"bCoef":1.1,"invMass":0,"damping":0,"cMask":["red","blue","ball"],"cGroup":["wall"]},{"pos":[9999,9999],"radius":0,"invMass":0,"color":"54EC","cMask":[],"cGroup":[]},{"pos":[9999,-9999],"radius":0,"invMass":0,"color":"54EC","cMask":[],"cGroup":[]},{"pos":[-9999,9999],"radius":0,"invMass":0,"color":"54EC","cMask":[],"cGroup":[]},{"pos":[-9999,-9999],"radius":0,"invMass":0,"color":"54EC","cMask":[],"cGroup":[]}],"playerPhysics":{"bCoef":0.05,"acceleration":0.11,"kickingAcceleration":0.085},"ballPhysics":"disc0","maxViewWidth":2250,"spawnDistance":400,"joints":[{"d0":19,"d1":20,"length":19998,"color":"ED6A5A"},{"d0":21,"d1":22,"length":19998,"color":"5995ED"}],"redSpawnPoints":[[-400,0],[-500,500],[-500,-500],[-800,0],[-800,650],[-800,-650],[-1400,400],[-1400,-400],[-1300,800],[-1300,-800],[-1850,0],[-400,1150]],"blueSpawnPoints":[[400,0],[500,500],[500,-500],[800,0],[800,650],[800,-650],[1400,400],[1400,-400],[1300,800],[1300,-800],[1850,0],[400,1150]]};

var room = HBInit({
  roomName  : "🏟️ RSx11 | Escanteio | Lateral | Powershot | 11v11",
  maxPlayers: 25,
  public    : true,
  noPlayer  : true,
  geo       : { code: "BR", lat: -30.0346, lon: -51.2177 }
});
room.setCustomStadium(JSON.stringify(MAP));

// ═══════════════════════════════════════════════════════════════════════════
//  DIMENSÕES REAIS DO CAMPO RSx11
// ═══════════════════════════════════════════════════════════════════════════

var powerShotMode = true;

// ─── TIMERS ────────────────────────────────────────────────────────────────
var throwTimeOut = 420;
var gkTimeOut    = 600;
var ckTimeOut    = 600;

// ─── POSIÇÕES DOS LANCES ───────────────────────────────────────────────────
var FIELD_X    = 1900;
var FIELD_Y    = 1000;
var GOAL_Y     = 170;
var CORNER_X   = 1870;
var CORNER_Y   = 975;
var GOALKICK_X = 1700;
var AREA_X     = 1150;
var THROW_WALL = 730;

// ─── ESTADO ────────────────────────────────────────────────────────────────
var running        = false;
var rsTouchTeam    = 0;
var rsActive       = true;
var rsReady        = false;
var rsCorner       = false;
var rsGoalKick     = false;
var rsSwingTimer   = 1000;
var rsTimer        = 0;
var outStatus      = "";
var throwInPosY    = 0;
var ballOutPosX    = 0;
var warningCount   = 0;
var boosterState   = false;
var boosterCount   = 0;
var psCounter      = 0;
var psPlayerID     = 0;
var psTrigger      = false;
var lastKickerId   = null;
var lastKickerName = null;
var lastKickerTeam = null;
var prevKickerId   = null;
var prevKickerTeam = null;

// ─── AUTO-BALANCE ESTADO ───────────────────────────────────────────────────
var autoBalanceEnabled = true;   // pode desativar via !ab
var balancePending     = false;  // flag p/ evitar múltiplas verificações simultâneas

function resetState() {
  rsTouchTeam    = 0;
  rsActive       = true;
  rsReady        = false;
  rsCorner       = false;
  rsGoalKick     = false;
  rsSwingTimer   = 1000;
  rsTimer        = 0;
  outStatus      = "";
  throwInPosY    = 0;
  ballOutPosX    = 0;
  warningCount   = 0;
  boosterState   = false;
  boosterCount   = 0;
  psCounter      = 0;
  psPlayerID     = 0;
  psTrigger      = false;
  lastKickerId   = null; lastKickerName = null; lastKickerTeam = null;
  prevKickerId   = null; prevKickerTeam = null;
  room.setDiscProperties(0, { invMass: 1.65, color: 0xFFFFFF, xgravity: 0, ygravity: 0 });
}

// ─── HELPERS ───────────────────────────────────────────────────────────────
function sleep(ms) { return new Promise(function(r) { setTimeout(r, ms); }); }

function announce(msg, color, style) {
  room.sendAnnouncement(msg, null, color || 0xFFFD82, style || "bold");
}

function pointDistance(p1, p2) {
  var dx = p1.x - p2.x, dy = p1.y - p2.y;
  return Math.sqrt(dx * dx + dy * dy);
}

function ballWarning(color, wc) {
  [200,400,600,800,1000,1200,1400,1600,1675,1750].forEach(function(ms, i) {
    sleep(ms).then(function() {
      if (warningCount === wc)
        room.setDiscProperties(0, { color: i % 2 === 0 ? 0xFFFFFF : color });
    });
  });
}

// ═══════════════════════════════════════════════════════════════════════════
//  ⚖️  AUTO-BALANCE
//  Regras:
//    • Diferença máxima permitida: 1 jogador
//    • Ao entrar em um time, verifica equilíbrio e move o último a entrar
//      para o time menor se a diferença for > 1
//    • Durante o jogo: move o último a entrar no time maior
//    • Fora do jogo: distribui aleariamente antes de iniciar (se !running)
//    • Não age se autoBalanceEnabled = false
// ═══════════════════════════════════════════════════════════════════════════
function getTeamCounts() {
  var pl   = room.getPlayerList();
  var reds = pl.filter(function(p) { return p.team === 1; });
  var blues = pl.filter(function(p) { return p.team === 2; });
  return { reds: reds, blues: blues };
}

function autoBalance(changedPlayer) {
  if (!autoBalanceEnabled || balancePending) return;
  var tc = getTeamCounts();
  var diff = tc.reds.length - tc.blues.length;
  if (Math.abs(diff) <= 1) return;  // diferença aceitável

  balancePending = true;
  setTimeout(function() {
    balancePending = false;
    var tc2  = getTeamCounts();
    var diff2 = tc2.reds.length - tc2.blues.length;
    if (Math.abs(diff2) <= 1) return;

    // Time com mais jogadores
    var bigTeam   = diff2 > 0 ? 1 : 2;
    var smallTeam = diff2 > 0 ? 2 : 1;
    var teamName  = bigTeam === 1 ? "🔴 Vermelho" : "🔵 Azul";
    var destName  = smallTeam === 1 ? "🔴 Vermelho" : "🔵 Azul";

    // Prefere mover o changedPlayer se ele está no time maior,
    // senão pega o último da lista do time maior
    var bigList = (bigTeam === 1 ? tc2.reds : tc2.blues);
    var target  = null;
    if (changedPlayer && changedPlayer.team === bigTeam) {
      target = changedPlayer;
    } else {
      target = bigList[bigList.length - 1];
    }

    if (!target) return;
    room.setPlayerTeam(target.id, smallTeam);
    announce(
      "⚖️ Auto-Balance: " + target.name + " movido de " + teamName + " → " + destName,
      0xFFDD00, "bold"
    );
  }, 300);
}

// ─── DISTRIBUIÇÃO ALEATÓRIA (pré-jogo) ────────────────────────────────────
// Embaralha todos os jogadores em times iguais antes de iniciar
function shuffleTeams() {
  var pl = room.getPlayerList().filter(function(p) { return p.team !== 0; });
  // Fisher-Yates shuffle
  for (var i = pl.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = pl[i]; pl[i] = pl[j]; pl[j] = tmp;
  }
  var half = Math.floor(pl.length / 2);
  pl.forEach(function(p, idx) {
    room.setPlayerTeam(p.id, idx < half ? 1 : 2);
  });
  announce("⚖️ Times balanceados aleatoriamente!", 0xFFDD00, "bold");
}

// ─── TENTATIVA DE AUTO-START ───────────────────────────────────────────────
// Inicia o jogo se ambos os times têm pelo menos 1 jogador e o jogo não está rodando
var autoStartTimer = null;

function tryAutoStart(delaySec) {
  if (autoStartTimer) { clearTimeout(autoStartTimer); autoStartTimer = null; }
  autoStartTimer = setTimeout(function() {
    autoStartTimer = null;
    if (running) return;
    var tc = getTeamCounts();
    if (tc.reds.length >= 1 && tc.blues.length >= 1) {
      announce("▶️ Iniciando partida em 3 segundos...", 0xFFFFFF, "bold");
      setTimeout(function() {
        if (!running) {
          var tc2 = getTeamCounts();
          if (tc2.reds.length >= 1 && tc2.blues.length >= 1) room.startGame();
        }
      }, 3000);
    }
  }, (delaySec || 2) * 1000);
}

// ═══════════════════════════════════════════════════════════════════════════
//  POWERSHOT
// ═══════════════════════════════════════════════════════════════════════════
function handleBallTouch() {
  var ballPos  = room.getBallPosition();
  var ballDisc = room.getDiscProperties(0);
  if (!ballDisc) return;
  var triggerDist = ballDisc.radius + 15 + 0.01;

  room.getPlayerList().forEach(function(player) {
    if (!player.position) return;
    var dist = pointDistance(player.position, ballPos);

    if (dist < triggerDist) {
      rsTouchTeam = player.team;

      if (powerShotMode
          && !rsCorner && !rsGoalKick
          && outStatus !== "blueThrow" && outStatus !== "redThrow") {
        if (psPlayerID !== player.id) {
          psPlayerID = player.id;
          psTrigger  = false;
          psCounter  = 0;
        } else {
          psCounter++;
          if (psCounter > 100 && !psTrigger && Math.round(ballDisc.invMass) !== 2) {
            room.setDiscProperties(0, { invMass: 2, color: 0xFFDD00 });
            announce("⚡ POWERSHOT — " + player.name + "!", 0xFFDD00, "bold");
            psTrigger = true;
          }
        }
      }

      if (!rsCorner && ballDisc.xgravity !== 0) {
        room.setDiscProperties(0, { xgravity: 0, ygravity: 0 });
        rsSwingTimer = 10000;
      }
    }

    if (powerShotMode
        && dist > triggerDist + 3
        && player.id === psPlayerID
        && psTrigger) {
      psTrigger  = false;
      psCounter  = 0;
      psPlayerID = 0;
      if (parseFloat(ballDisc.invMass.toFixed(2)) !== 1.65) {
        room.setDiscProperties(0, { invMass: 1.65, color: 0xFFFFFF });
        announce("❌ POWERSHOT CANCELADO!", 0xFF4444, "bold");
      }
    }
  });
}

// ═══════════════════════════════════════════════════════════════════════════
//  BLOQUEIOS DURANTE LANCES PARADOS
// ═══════════════════════════════════════════════════════════════════════════
function blockThrowIn() {
  if (outStatus !== "redThrow" && outStatus !== "blueThrow") return;
  var isRedThrow  = (outStatus === "redThrow");
  var blockedTeam = isRedThrow ? 2 : 1;

  room.getPlayerList().filter(function(p) { return p.team !== 0; }).forEach(function(p) {
    var pd = room.getPlayerDiscProperties(p.id);
    if (!pd) return;
    if (pd.invMass < 9000000)
      room.setPlayerDiscProperties(p.id, { invMass: 9999999 });
    if (p.team === blockedTeam) {
      var wall     = throwInPosY > 0 ? THROW_WALL : -THROW_WALL;
      var tooClose = throwInPosY > 0 ? pd.y > wall : pd.y < wall;
      if (tooClose) room.setPlayerDiscProperties(p.id, { y: wall, yspeed: 0 });
    }
  });
}

function blockGoalKick() {
  if (outStatus !== "redGK" && outStatus !== "blueGK") return;
  var isBlueGK    = (outStatus === "blueGK");
  var blockedTeam = isBlueGK ? 1 : 2;
  var side        = isBlueGK ? 1 : -1;

  room.getPlayerList().filter(function(p) { return p.team === blockedTeam; }).forEach(function(p) {
    var pd = room.getPlayerDiscProperties(p.id);
    if (!pd) return;
    if (pd.x * side > AREA_X)
      room.setPlayerDiscProperties(p.id, { x: side * (AREA_X - 10), xspeed: 0 });
  });
}

function blockCorner() {
  if (outStatus !== "redCK" && outStatus !== "blueCK") return;
  var blockedTeam = (outStatus === "redCK") ? 2 : 1;
  var ball = room.getBallPosition();

  room.getPlayerList().filter(function(p) { return p.team === blockedTeam; }).forEach(function(p) {
    var pd = room.getPlayerDiscProperties(p.id);
    if (!pd) return;
    var dx = pd.x - ball.x, dy = pd.y - ball.y;
    var dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 250 && dist > 0.1) {
      var r = 250 / dist;
      room.setPlayerDiscProperties(p.id, {
        x: ball.x + dx * r, y: ball.y + dy * r,
        xspeed: 0, yspeed: 0
      });
    } else if (dist <= 0.1) {
      room.setPlayerDiscProperties(p.id, { x: pd.x + 250, xspeed: 0 });
    }
  });
}

function removeBlock() {
  if (!rsActive || outStatus !== "") return;
  room.getPlayerList().filter(function(p) { return p.team !== 0; }).forEach(function(p) {
    var pd = room.getPlayerDiscProperties(p.id);
    if (pd && pd.invMass > 1)
      room.setPlayerDiscProperties(p.id, { invMass: 0.5 });
  });
}

// ═══════════════════════════════════════════════════════════════════════════
//  TICK PRINCIPAL (60x/s)
// ═══════════════════════════════════════════════════════════════════════════
room.onGameTick = function() {
  if (!running) return;
  handleBallTouch();
  realSoccerRef();
};

function realSoccerRef() {
  blockThrowIn();
  blockGoalKick();
  blockCorner();
  removeBlock();

  if (rsTimer < 99999 && !rsActive && rsReady) rsTimer++;

  if (rsSwingTimer < 150 && !rsCorner && !rsGoalKick) {
    rsSwingTimer++;
    if (rsSwingTimer > 5) {
      var bd = room.getDiscProperties(0);
      room.setDiscProperties(0, {
        xgravity: bd.xgravity * 0.97,
        ygravity: bd.ygravity * 0.97
      });
    }
    if (rsSwingTimer === 150) room.setDiscProperties(0, { xgravity: 0, ygravity: 0 });
  }

  if (boosterState && ++boosterCount > 30) {
    boosterState = false; boosterCount = 0;
    room.setDiscProperties(0, { cMask: 63 });
  }

  var bp = room.getBallPosition();
  if (bp.x === 0 && bp.y === 0) { rsActive = true; outStatus = ""; }

  if (!rsActive) {
    if (outStatus === "redThrow" || outStatus === "blueThrow") {
      var isRed   = (outStatus === "redThrow");
      var nextOut = isRed ? "blueThrow" : "redThrow";
      var wColor  = isRed ? 0xff3f34 : 0x0fbcf9;
      if (rsTimer === throwTimeOut - 120) ballWarning(wColor, ++warningCount);
      if (rsTimer === throwTimeOut) {
        outStatus = nextOut; rsTimer = 0;
        var bx = ballOutPosX, by = throwInPosY, wasRed = isRed;
        sleep(100).then(function() {
          room.setDiscProperties(0, {
            color: wasRed ? 0x0fbcf9 : 0xff3f34,
            xspeed: 0, yspeed: 0, x: bx, y: by
          });
        });
      }
    }
    else if (outStatus === "blueGK" || outStatus === "redGK") {
      var gkColor = (outStatus === "blueGK") ? 0x0fbcf9 : 0xff3f34;
      if (rsTimer === gkTimeOut - 120) ballWarning(gkColor, ++warningCount);
      if (rsTimer === gkTimeOut) {
        outStatus = ""; rsTimer = 1000000;
        room.setDiscProperties(0, { color: 0xFFFFFF, xgravity: 0, ygravity: 0 });
      }
    }
    else if (outStatus === "blueCK" || outStatus === "redCK") {
      var ckColor = (outStatus === "blueCK") ? 0x0fbcf9 : 0xff3f34;
      if (rsTimer === ckTimeOut - 120) ballWarning(ckColor, ++warningCount);
      if (rsTimer === ckTimeOut) {
        outStatus = ""; rsTimer = 1000000;
        room.setDiscProperties(0, { color: 0xFFFFFF });
      }
    }
    return;
  }

  // ── LATERAL ──────────────────────────────────────────────────────────────
  if (bp.y > FIELD_Y || bp.y < -FIELD_Y) {
    rsActive = false;
    room.setDiscProperties(0, { xgravity: 0, ygravity: 0 });
    ballOutPosX = Math.max(-(FIELD_X - 30), Math.min(FIELD_X - 30, Math.round(bp.x * 10) / 10));
    throwInPosY = bp.y > 0 ? FIELD_Y : -FIELD_Y;
    var tTeam  = (rsTouchTeam === 1) ? "blueThrow" : "redThrow";
    var tColor = (tTeam === "blueThrow") ? 0x0fbcf9 : 0xff3f34;
    var tLabel = (tTeam === "blueThrow") ? "↔️ LATERAL 🔵 Azul" : "↔️ LATERAL 🔴 Vermelho";
    var bx = ballOutPosX, by = throwInPosY;
    sleep(100).then(function() {
      outStatus = tTeam; rsTimer = 0; rsReady = true;
      room.setDiscProperties(0, {
        xspeed: 0, yspeed: 0, x: bx, y: by,
        xgravity: 0, ygravity: 0, color: tColor
      });
      announce(tLabel, tColor);
    });
    return;
  }

  // ── LINHA DE FUNDO DIREITA ────────────────────────────────────────────────
  if (bp.x > FIELD_X && Math.abs(bp.y) > GOAL_Y) {
    rsActive = false;
    room.setDiscProperties(0, { xgravity: 0, ygravity: 0 });
    room.getPlayerList().filter(function(p) { return p.team !== 0; })
        .forEach(function(p) { room.setPlayerDiscProperties(p.id, { invMass: 100000 }); });

    if (rsTouchTeam === 1) {
      sleep(100).then(function() {
        outStatus = "blueGK"; rsTimer = 0; rsReady = true;
        rsGoalKick = true; rsSwingTimer = 0; boosterCount = 0; boosterState = false;
        announce("🥅 TIRO DE META 🔵 Azul", 0x0fbcf9);
        room.setDiscProperties(0, {
          xspeed: 0, yspeed: 0, x: GOALKICK_X, y: 0,
          color: 0x0fbcf9, cMask: 268435519, xgravity: 0, ygravity: 0
        });
      });
    } else {
      var cy = bp.y < 0 ? -CORNER_Y : CORNER_Y;
      rsSwingTimer = 0;
      sleep(100).then(function() {
        rsCorner = true; outStatus = "redCK"; rsTimer = 0; rsReady = true;
        boosterCount = 0; boosterState = false;
        announce("🚩 ESCANTEIO 🔴 Vermelho", 0xff3f34);
        room.setDiscProperties(0, {
          x: CORNER_X, y: cy, xspeed: 0, yspeed: 0,
          color: 0xff3f34, cMask: 268435519, xgravity: 0, ygravity: 0
        });
      });
    }
    return;
  }

  // ── LINHA DE FUNDO ESQUERDA ───────────────────────────────────────────────
  if (bp.x < -FIELD_X && Math.abs(bp.y) > GOAL_Y) {
    rsActive = false;
    room.setDiscProperties(0, { xgravity: 0, ygravity: 0 });
    room.getPlayerList().filter(function(p) { return p.team !== 0; })
        .forEach(function(p) { room.setPlayerDiscProperties(p.id, { invMass: 100000 }); });

    if (rsTouchTeam === 1) {
      var cy = bp.y < 0 ? -CORNER_Y : CORNER_Y;
      rsSwingTimer = 0;
      sleep(100).then(function() {
        rsCorner = true; outStatus = "blueCK"; rsTimer = 0; rsReady = true;
        boosterCount = 0; boosterState = false;
        announce("🚩 ESCANTEIO 🔵 Azul", 0x0fbcf9);
        room.setDiscProperties(0, {
          x: -CORNER_X, y: cy, xspeed: 0, yspeed: 0,
          color: 0x0fbcf9, cMask: 268435519, xgravity: 0, ygravity: 0
        });
      });
    } else {
      sleep(100).then(function() {
        outStatus = "redGK"; rsTimer = 0; rsReady = true;
        rsGoalKick = true; rsSwingTimer = 0; boosterCount = 0; boosterState = false;
        announce("🥅 TIRO DE META 🔴 Vermelho", 0xff3f34);
        room.setDiscProperties(0, {
          xspeed: 0, yspeed: 0, x: -GOALKICK_X, y: 0,
          color: 0xff3f34, cMask: 268435519, xgravity: 0, ygravity: 0
        });
      });
    }
    return;
  }
}

// ═══════════════════════════════════════════════════════════════════════════
//  EVENTO: CHUTE
// ═══════════════════════════════════════════════════════════════════════════
room.onPlayerBallKick = function(player) {
  if (!running) return;

  rsTouchTeam    = player.team;
  prevKickerId   = lastKickerId;
  prevKickerTeam = lastKickerTeam;
  lastKickerId   = player.id;
  lastKickerName = player.name;
  lastKickerTeam = player.team;

  if (powerShotMode) {
    if (psCounter > 100) {
      var pd = room.getPlayerDiscProperties(player.id);
      if (pd) {
        room.setDiscProperties(0, {
          xgravity: -pd.yspeed / 30,
          ygravity: -pd.yspeed / 30
        });
        rsSwingTimer = 50;
        announce("💥 CHUTÃO! — " + player.name, 0x33dddd, "bold");
      }
    }
    psCounter = 0; psPlayerID = 0; psTrigger = false;
    if (parseFloat(room.getDiscProperties(0).invMass.toFixed(2)) !== 1.65)
      room.setDiscProperties(0, { invMass: 1.65, color: 0xFFFFFF });
  }

  if (rsReady) {
    room.getPlayerList().filter(function(p) { return p.team !== 0; }).forEach(function(p) {
      var pd = room.getPlayerDiscProperties(p.id);
      if (pd && pd.invMass > 1) room.setPlayerDiscProperties(p.id, { invMass: 0.5 });
    });
  }

  if (!rsActive && rsReady && (rsCorner || rsGoalKick)) {
    boosterState = true;
    rsActive = true; rsReady = false;
    room.setDiscProperties(0, { color: 0xFFFFFF });
    rsTimer = 1000000; warningCount++;
    var pd2 = room.getPlayerDiscProperties(player.id);
    if (pd2) {
      if (rsCorner)
        room.setDiscProperties(0, { xgravity: pd2.xspeed / 16 * -1, ygravity: pd2.yspeed / 16 * -1 });
      if (rsGoalKick)
        room.setDiscProperties(0, { xgravity: 0, ygravity: pd2.yspeed / 20 * -1 });
    }
    rsCorner = false; rsGoalKick = false; outStatus = "";
    return;
  }

  if (!rsActive && (outStatus === "redThrow" || outStatus === "blueThrow")) {
    outStatus = ""; rsActive = true; rsReady = false;
    room.setDiscProperties(0, { color: 0xFFFFFF });
    rsTimer = 1000000; warningCount++;
  }
};

// ─── GOL ───────────────────────────────────────────────────────────────────
room.onTeamGoal = function() {
  rsActive = false; outStatus = "";
  rsCorner = false; rsGoalKick = false;
  psCounter = 0; psPlayerID = 0; psTrigger = false;
  room.setDiscProperties(0, { invMass: 1.65, color: 0xFFFFFF, xgravity: 0, ygravity: 0 });
};

room.onPositionsReset = function() { rsActive = true; outStatus = ""; };

// ─── INÍCIO ────────────────────────────────────────────────────────────────
room.onGameStart = function() {
  running = true;
  resetState();
  setTimeout(function() {
    room.sendAnnouncement("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", null, 0xFFFFFF, "bold");
    room.sendAnnouncement("🏟️  RSx11 Bot | Porto Alegre 🟢", null, 0xFFFFFF, "bold");
    room.sendAnnouncement("🚩 Escanteio · 🥅 Tiro de Meta · ↔️ Lateral", null, 0xFFFFFF, "bold");
    room.sendAnnouncement("⚡ Powershot: segure ~1.7s a bola e chute!", null, 0xFFDD00, "bold");
    room.sendAnnouncement("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", null, 0xFFFFFF, "bold");
  }, 500);
};

// ─── FIM DO JOGO → AUTO RESTART ────────────────────────────────────────────
room.onGameStop = function() {
  running = false;
  resetState();
  // Tenta reiniciar após pausa curta
  setTimeout(function() {
    tryAutoStart(5);
  }, 300);
};

// ═══════════════════════════════════════════════════════════════════════════
//  EVENTO: JOGADOR ENTRA EM UM TIME
//  → Auto-assign para o time menor  (pré-jogo)
//  → Auto-balance se desequilibrado (durante ou fora do jogo)
//  → Auto-start se ambos os times têm jogadores
// ═══════════════════════════════════════════════════════════════════════════
room.onPlayerTeamChange = function(changedPlayer) {
  // Durante o jogo: mantém bloqueios em lances parados
  if (running) {
    if (!rsActive && (rsGoalKick || rsCorner))
      room.getPlayerList().forEach(function(p) {
        if (p.position) room.setPlayerDiscProperties(p.id, { invMass: 100000 });
      });
    // Verifica balance durante a partida também
    autoBalance(changedPlayer);
    return;
  }

  // Fora do jogo: balance e auto-start
  autoBalance(changedPlayer);
  tryAutoStart(2);
};

// ═══════════════════════════════════════════════════════════════════════════
//  EVENTO: JOGADOR ENTRA NA SALA
//  → Auto-assign: coloca no time com menos jogadores
// ═══════════════════════════════════════════════════════════════════════════
room.onPlayerJoin = function(player) {
  setTimeout(function() {
    // Só auto-assign se o jogo não estiver rodando e o jogador ainda estiver no spec
    var p = room.getPlayerList().filter(function(pp) { return pp.id === player.id; })[0];
    if (!p || p.team !== 0 || running) return;

    var tc = getTeamCounts();
    // Coloca no time menor; se iguais, alterna (vermelho tem prioridade)
    var targetTeam = tc.reds.length <= tc.blues.length ? 1 : 2;
    room.setPlayerTeam(player.id, targetTeam);
    var teamLabel = targetTeam === 1 ? "🔴 Vermelho" : "🔵 Azul";
    announce("👋 " + player.name + " entrou no time " + teamLabel, 0xCCCCCC, "normal");
  }, 800); // pequena espera para o jogador carregar
};

// ─── JOGADOR SAI ───────────────────────────────────────────────────────────
room.onPlayerLeave = function(player) {
  if (!running) {
    // Fora do jogo: verifica se ainda dá para balancear
    setTimeout(function() { autoBalance(null); }, 300);
    return;
  }
  var pl = room.getPlayerList();
  // Para o jogo se um dos times ficou vazio
  if (!pl.some(function(p) { return p.team === 1 && p.id !== player.id; }) ||
      !pl.some(function(p) { return p.team === 2 && p.id !== player.id; }))
    room.stopGame();
  else
    autoBalance(null); // rebalanceia se necessário
};

// ─── COMANDOS ──────────────────────────────────────────────────────────────
room.onPlayerChat = function(player, msg) {
  if (!player.admin) return;
  var cmd = msg.trim().toLowerCase();

  if (cmd === "!reset") {
    resetState();
    if (running) room.setDiscProperties(0, { x: 0, y: 0, xspeed: 0, yspeed: 0 });
    room.sendChat("🔄 Estado resetado!"); return false;
  }
  if (cmd === "!ps") {
    powerShotMode = !powerShotMode;
    room.sendChat("⚡ Powershot " + (powerShotMode ? "ATIVADO ✅" : "DESATIVADO ❌"));
    return false;
  }
  if (cmd === "!ab") {
    autoBalanceEnabled = !autoBalanceEnabled;
    room.sendChat("⚖️ Auto-Balance " + (autoBalanceEnabled ? "ATIVADO ✅" : "DESATIVADO ❌"));
    return false;
  }
  if (cmd === "!shuffle") {
    if (running) { room.sendChat("❌ Não é possível embaralhar durante o jogo."); return false; }
    shuffleTeams();
    return false;
  }
  if (cmd === "!start") {
    if (!running) {
      var tc = getTeamCounts();
      if (tc.reds.length >= 1 && tc.blues.length >= 1) room.startGame();
      else room.sendChat("❌ Precisa de pelo menos 1 jogador em cada time.");
    }
    return false;
  }
  if (cmd === "!stop") {
    if (running) room.stopGame();
    return false;
  }
  if (cmd === "!help") {
    room.sendChat("📋 Admin: !reset | !ps | !ab | !shuffle | !start | !stop | !help");
    return false;
  }
};

room.sendChat("✅ RSx11 Bot pronto! Auto-Start e Auto-Balance ativados.");
