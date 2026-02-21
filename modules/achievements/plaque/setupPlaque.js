import { setupAchievementPlaque } from "/modules/achievements/module.js";

var spawned = document.getElementById("spawnedAchievementPlaque");
setupAchievementPlaque(spawned);

document.getElementById("plaqueSpawner").remove();