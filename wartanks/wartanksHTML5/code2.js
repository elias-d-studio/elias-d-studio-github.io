gdjs.Boss_32FightCode = {};
gdjs.Boss_32FightCode.localVariables = [];
gdjs.Boss_32FightCode.idToCallbackMap = new Map();
gdjs.Boss_32FightCode.forEachIndex2 = 0;

gdjs.Boss_32FightCode.forEachIndex3 = 0;

gdjs.Boss_32FightCode.forEachIndex4 = 0;

gdjs.Boss_32FightCode.forEachObjects2 = [];

gdjs.Boss_32FightCode.forEachObjects3 = [];

gdjs.Boss_32FightCode.forEachObjects4 = [];

gdjs.Boss_32FightCode.forEachTemporary2 = null;

gdjs.Boss_32FightCode.forEachTemporary3 = null;

gdjs.Boss_32FightCode.forEachTemporary4 = null;

gdjs.Boss_32FightCode.forEachTotalCount2 = 0;

gdjs.Boss_32FightCode.forEachTotalCount3 = 0;

gdjs.Boss_32FightCode.forEachTotalCount4 = 0;

gdjs.Boss_32FightCode.GDShellObjects1= [];
gdjs.Boss_32FightCode.GDShellObjects2= [];
gdjs.Boss_32FightCode.GDShellObjects3= [];
gdjs.Boss_32FightCode.GDShellObjects4= [];
gdjs.Boss_32FightCode.GDShellObjects5= [];
gdjs.Boss_32FightCode.GDShellObjects6= [];
gdjs.Boss_32FightCode.GDMaintilemapObjects1= [];
gdjs.Boss_32FightCode.GDMaintilemapObjects2= [];
gdjs.Boss_32FightCode.GDMaintilemapObjects3= [];
gdjs.Boss_32FightCode.GDMaintilemapObjects4= [];
gdjs.Boss_32FightCode.GDMaintilemapObjects5= [];
gdjs.Boss_32FightCode.GDMaintilemapObjects6= [];
gdjs.Boss_32FightCode.GDTree1Objects1= [];
gdjs.Boss_32FightCode.GDTree1Objects2= [];
gdjs.Boss_32FightCode.GDTree1Objects3= [];
gdjs.Boss_32FightCode.GDTree1Objects4= [];
gdjs.Boss_32FightCode.GDTree1Objects5= [];
gdjs.Boss_32FightCode.GDTree1Objects6= [];
gdjs.Boss_32FightCode.GDTree1_9595colour2Objects1= [];
gdjs.Boss_32FightCode.GDTree1_9595colour2Objects2= [];
gdjs.Boss_32FightCode.GDTree1_9595colour2Objects3= [];
gdjs.Boss_32FightCode.GDTree1_9595colour2Objects4= [];
gdjs.Boss_32FightCode.GDTree1_9595colour2Objects5= [];
gdjs.Boss_32FightCode.GDTree1_9595colour2Objects6= [];
gdjs.Boss_32FightCode.GDTree2Objects1= [];
gdjs.Boss_32FightCode.GDTree2Objects2= [];
gdjs.Boss_32FightCode.GDTree2Objects3= [];
gdjs.Boss_32FightCode.GDTree2Objects4= [];
gdjs.Boss_32FightCode.GDTree2Objects5= [];
gdjs.Boss_32FightCode.GDTree2Objects6= [];
gdjs.Boss_32FightCode.GDTree2_9595small_9595colour2Objects1= [];
gdjs.Boss_32FightCode.GDTree2_9595small_9595colour2Objects2= [];
gdjs.Boss_32FightCode.GDTree2_9595small_9595colour2Objects3= [];
gdjs.Boss_32FightCode.GDTree2_9595small_9595colour2Objects4= [];
gdjs.Boss_32FightCode.GDTree2_9595small_9595colour2Objects5= [];
gdjs.Boss_32FightCode.GDTree2_9595small_9595colour2Objects6= [];
gdjs.Boss_32FightCode.GDRock1Objects1= [];
gdjs.Boss_32FightCode.GDRock1Objects2= [];
gdjs.Boss_32FightCode.GDRock1Objects3= [];
gdjs.Boss_32FightCode.GDRock1Objects4= [];
gdjs.Boss_32FightCode.GDRock1Objects5= [];
gdjs.Boss_32FightCode.GDRock1Objects6= [];
gdjs.Boss_32FightCode.GDRock2Objects1= [];
gdjs.Boss_32FightCode.GDRock2Objects2= [];
gdjs.Boss_32FightCode.GDRock2Objects3= [];
gdjs.Boss_32FightCode.GDRock2Objects4= [];
gdjs.Boss_32FightCode.GDRock2Objects5= [];
gdjs.Boss_32FightCode.GDRock2Objects6= [];
gdjs.Boss_32FightCode.GDRock3Objects1= [];
gdjs.Boss_32FightCode.GDRock3Objects2= [];
gdjs.Boss_32FightCode.GDRock3Objects3= [];
gdjs.Boss_32FightCode.GDRock3Objects4= [];
gdjs.Boss_32FightCode.GDRock3Objects5= [];
gdjs.Boss_32FightCode.GDRock3Objects6= [];
gdjs.Boss_32FightCode.GDRock_9595colour2Objects1= [];
gdjs.Boss_32FightCode.GDRock_9595colour2Objects2= [];
gdjs.Boss_32FightCode.GDRock_9595colour2Objects3= [];
gdjs.Boss_32FightCode.GDRock_9595colour2Objects4= [];
gdjs.Boss_32FightCode.GDRock_9595colour2Objects5= [];
gdjs.Boss_32FightCode.GDRock_9595colour2Objects6= [];
gdjs.Boss_32FightCode.GDTree2_9595colour2Objects1= [];
gdjs.Boss_32FightCode.GDTree2_9595colour2Objects2= [];
gdjs.Boss_32FightCode.GDTree2_9595colour2Objects3= [];
gdjs.Boss_32FightCode.GDTree2_9595colour2Objects4= [];
gdjs.Boss_32FightCode.GDTree2_9595colour2Objects5= [];
gdjs.Boss_32FightCode.GDTree2_9595colour2Objects6= [];
gdjs.Boss_32FightCode.GDTentObjects1= [];
gdjs.Boss_32FightCode.GDTentObjects2= [];
gdjs.Boss_32FightCode.GDTentObjects3= [];
gdjs.Boss_32FightCode.GDTentObjects4= [];
gdjs.Boss_32FightCode.GDTentObjects5= [];
gdjs.Boss_32FightCode.GDTentObjects6= [];
gdjs.Boss_32FightCode.GDBuilding1Objects1= [];
gdjs.Boss_32FightCode.GDBuilding1Objects2= [];
gdjs.Boss_32FightCode.GDBuilding1Objects3= [];
gdjs.Boss_32FightCode.GDBuilding1Objects4= [];
gdjs.Boss_32FightCode.GDBuilding1Objects5= [];
gdjs.Boss_32FightCode.GDBuilding1Objects6= [];
gdjs.Boss_32FightCode.GDBuilding2Objects1= [];
gdjs.Boss_32FightCode.GDBuilding2Objects2= [];
gdjs.Boss_32FightCode.GDBuilding2Objects3= [];
gdjs.Boss_32FightCode.GDBuilding2Objects4= [];
gdjs.Boss_32FightCode.GDBuilding2Objects5= [];
gdjs.Boss_32FightCode.GDBuilding2Objects6= [];
gdjs.Boss_32FightCode.GDTent2Objects1= [];
gdjs.Boss_32FightCode.GDTent2Objects2= [];
gdjs.Boss_32FightCode.GDTent2Objects3= [];
gdjs.Boss_32FightCode.GDTent2Objects4= [];
gdjs.Boss_32FightCode.GDTent2Objects5= [];
gdjs.Boss_32FightCode.GDTent2Objects6= [];
gdjs.Boss_32FightCode.GDTent3Objects1= [];
gdjs.Boss_32FightCode.GDTent3Objects2= [];
gdjs.Boss_32FightCode.GDTent3Objects3= [];
gdjs.Boss_32FightCode.GDTent3Objects4= [];
gdjs.Boss_32FightCode.GDTent3Objects5= [];
gdjs.Boss_32FightCode.GDTent3Objects6= [];
gdjs.Boss_32FightCode.GDFortifications1Objects1= [];
gdjs.Boss_32FightCode.GDFortifications1Objects2= [];
gdjs.Boss_32FightCode.GDFortifications1Objects3= [];
gdjs.Boss_32FightCode.GDFortifications1Objects4= [];
gdjs.Boss_32FightCode.GDFortifications1Objects5= [];
gdjs.Boss_32FightCode.GDFortifications1Objects6= [];
gdjs.Boss_32FightCode.GDForifications_95952Objects1= [];
gdjs.Boss_32FightCode.GDForifications_95952Objects2= [];
gdjs.Boss_32FightCode.GDForifications_95952Objects3= [];
gdjs.Boss_32FightCode.GDForifications_95952Objects4= [];
gdjs.Boss_32FightCode.GDForifications_95952Objects5= [];
gdjs.Boss_32FightCode.GDForifications_95952Objects6= [];
gdjs.Boss_32FightCode.GDForifications1_9595circleObjects1= [];
gdjs.Boss_32FightCode.GDForifications1_9595circleObjects2= [];
gdjs.Boss_32FightCode.GDForifications1_9595circleObjects3= [];
gdjs.Boss_32FightCode.GDForifications1_9595circleObjects4= [];
gdjs.Boss_32FightCode.GDForifications1_9595circleObjects5= [];
gdjs.Boss_32FightCode.GDForifications1_9595circleObjects6= [];
gdjs.Boss_32FightCode.GDWooding_9595buildingObjects1= [];
gdjs.Boss_32FightCode.GDWooding_9595buildingObjects2= [];
gdjs.Boss_32FightCode.GDWooding_9595buildingObjects3= [];
gdjs.Boss_32FightCode.GDWooding_9595buildingObjects4= [];
gdjs.Boss_32FightCode.GDWooding_9595buildingObjects5= [];
gdjs.Boss_32FightCode.GDWooding_9595buildingObjects6= [];
gdjs.Boss_32FightCode.GDWatchtowerObjects1= [];
gdjs.Boss_32FightCode.GDWatchtowerObjects2= [];
gdjs.Boss_32FightCode.GDWatchtowerObjects3= [];
gdjs.Boss_32FightCode.GDWatchtowerObjects4= [];
gdjs.Boss_32FightCode.GDWatchtowerObjects5= [];
gdjs.Boss_32FightCode.GDWatchtowerObjects6= [];
gdjs.Boss_32FightCode.GDBox1Objects1= [];
gdjs.Boss_32FightCode.GDBox1Objects2= [];
gdjs.Boss_32FightCode.GDBox1Objects3= [];
gdjs.Boss_32FightCode.GDBox1Objects4= [];
gdjs.Boss_32FightCode.GDBox1Objects5= [];
gdjs.Boss_32FightCode.GDBox1Objects6= [];
gdjs.Boss_32FightCode.GDGeneratorObjects1= [];
gdjs.Boss_32FightCode.GDGeneratorObjects2= [];
gdjs.Boss_32FightCode.GDGeneratorObjects3= [];
gdjs.Boss_32FightCode.GDGeneratorObjects4= [];
gdjs.Boss_32FightCode.GDGeneratorObjects5= [];
gdjs.Boss_32FightCode.GDGeneratorObjects6= [];
gdjs.Boss_32FightCode.GDBuilding_9595HilicoperpadObjects1= [];
gdjs.Boss_32FightCode.GDBuilding_9595HilicoperpadObjects2= [];
gdjs.Boss_32FightCode.GDBuilding_9595HilicoperpadObjects3= [];
gdjs.Boss_32FightCode.GDBuilding_9595HilicoperpadObjects4= [];
gdjs.Boss_32FightCode.GDBuilding_9595HilicoperpadObjects5= [];
gdjs.Boss_32FightCode.GDBuilding_9595HilicoperpadObjects6= [];
gdjs.Boss_32FightCode.GDDestroyed_9595buldingsObjects1= [];
gdjs.Boss_32FightCode.GDDestroyed_9595buldingsObjects2= [];
gdjs.Boss_32FightCode.GDDestroyed_9595buldingsObjects3= [];
gdjs.Boss_32FightCode.GDDestroyed_9595buldingsObjects4= [];
gdjs.Boss_32FightCode.GDDestroyed_9595buldingsObjects5= [];
gdjs.Boss_32FightCode.GDDestroyed_9595buldingsObjects6= [];
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects1= [];
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2= [];
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3= [];
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4= [];
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5= [];
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects6= [];
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects1= [];
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2= [];
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3= [];
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4= [];
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects5= [];
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects6= [];
gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects1= [];
gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects2= [];
gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects3= [];
gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects4= [];
gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects5= [];
gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects6= [];
gdjs.Boss_32FightCode.GDStarWayPoint1Objects1= [];
gdjs.Boss_32FightCode.GDStarWayPoint1Objects2= [];
gdjs.Boss_32FightCode.GDStarWayPoint1Objects3= [];
gdjs.Boss_32FightCode.GDStarWayPoint1Objects4= [];
gdjs.Boss_32FightCode.GDStarWayPoint1Objects5= [];
gdjs.Boss_32FightCode.GDStarWayPoint1Objects6= [];
gdjs.Boss_32FightCode.GDUpMarkerObjects1= [];
gdjs.Boss_32FightCode.GDUpMarkerObjects2= [];
gdjs.Boss_32FightCode.GDUpMarkerObjects3= [];
gdjs.Boss_32FightCode.GDUpMarkerObjects4= [];
gdjs.Boss_32FightCode.GDUpMarkerObjects5= [];
gdjs.Boss_32FightCode.GDUpMarkerObjects6= [];
gdjs.Boss_32FightCode.GDDownMarkerObjects1= [];
gdjs.Boss_32FightCode.GDDownMarkerObjects2= [];
gdjs.Boss_32FightCode.GDDownMarkerObjects3= [];
gdjs.Boss_32FightCode.GDDownMarkerObjects4= [];
gdjs.Boss_32FightCode.GDDownMarkerObjects5= [];
gdjs.Boss_32FightCode.GDDownMarkerObjects6= [];
gdjs.Boss_32FightCode.GDEnemySpawnCheckPointObjects1= [];
gdjs.Boss_32FightCode.GDEnemySpawnCheckPointObjects2= [];
gdjs.Boss_32FightCode.GDEnemySpawnCheckPointObjects3= [];
gdjs.Boss_32FightCode.GDEnemySpawnCheckPointObjects4= [];
gdjs.Boss_32FightCode.GDEnemySpawnCheckPointObjects5= [];
gdjs.Boss_32FightCode.GDEnemySpawnCheckPointObjects6= [];
gdjs.Boss_32FightCode.GDExplosionObjects1= [];
gdjs.Boss_32FightCode.GDExplosionObjects2= [];
gdjs.Boss_32FightCode.GDExplosionObjects3= [];
gdjs.Boss_32FightCode.GDExplosionObjects4= [];
gdjs.Boss_32FightCode.GDExplosionObjects5= [];
gdjs.Boss_32FightCode.GDExplosionObjects6= [];
gdjs.Boss_32FightCode.GDExplosion2Objects1= [];
gdjs.Boss_32FightCode.GDExplosion2Objects2= [];
gdjs.Boss_32FightCode.GDExplosion2Objects3= [];
gdjs.Boss_32FightCode.GDExplosion2Objects4= [];
gdjs.Boss_32FightCode.GDExplosion2Objects5= [];
gdjs.Boss_32FightCode.GDExplosion2Objects6= [];
gdjs.Boss_32FightCode.GDExplosion3Objects1= [];
gdjs.Boss_32FightCode.GDExplosion3Objects2= [];
gdjs.Boss_32FightCode.GDExplosion3Objects3= [];
gdjs.Boss_32FightCode.GDExplosion3Objects4= [];
gdjs.Boss_32FightCode.GDExplosion3Objects5= [];
gdjs.Boss_32FightCode.GDExplosion3Objects6= [];
gdjs.Boss_32FightCode.GDExplosion4Objects1= [];
gdjs.Boss_32FightCode.GDExplosion4Objects2= [];
gdjs.Boss_32FightCode.GDExplosion4Objects3= [];
gdjs.Boss_32FightCode.GDExplosion4Objects4= [];
gdjs.Boss_32FightCode.GDExplosion4Objects5= [];
gdjs.Boss_32FightCode.GDExplosion4Objects6= [];
gdjs.Boss_32FightCode.GDWaterExplosionObjects1= [];
gdjs.Boss_32FightCode.GDWaterExplosionObjects2= [];
gdjs.Boss_32FightCode.GDWaterExplosionObjects3= [];
gdjs.Boss_32FightCode.GDWaterExplosionObjects4= [];
gdjs.Boss_32FightCode.GDWaterExplosionObjects5= [];
gdjs.Boss_32FightCode.GDWaterExplosionObjects6= [];
gdjs.Boss_32FightCode.GDExplosion5Objects1= [];
gdjs.Boss_32FightCode.GDExplosion5Objects2= [];
gdjs.Boss_32FightCode.GDExplosion5Objects3= [];
gdjs.Boss_32FightCode.GDExplosion5Objects4= [];
gdjs.Boss_32FightCode.GDExplosion5Objects5= [];
gdjs.Boss_32FightCode.GDExplosion5Objects6= [];
gdjs.Boss_32FightCode.GDPlayerHealthBarObjects1= [];
gdjs.Boss_32FightCode.GDPlayerHealthBarObjects2= [];
gdjs.Boss_32FightCode.GDPlayerHealthBarObjects3= [];
gdjs.Boss_32FightCode.GDPlayerHealthBarObjects4= [];
gdjs.Boss_32FightCode.GDPlayerHealthBarObjects5= [];
gdjs.Boss_32FightCode.GDPlayerHealthBarObjects6= [];
gdjs.Boss_32FightCode.GDEnemyHealthBarObjects1= [];
gdjs.Boss_32FightCode.GDEnemyHealthBarObjects2= [];
gdjs.Boss_32FightCode.GDEnemyHealthBarObjects3= [];
gdjs.Boss_32FightCode.GDEnemyHealthBarObjects4= [];
gdjs.Boss_32FightCode.GDEnemyHealthBarObjects5= [];
gdjs.Boss_32FightCode.GDEnemyHealthBarObjects6= [];
gdjs.Boss_32FightCode.GDBulletObjects1= [];
gdjs.Boss_32FightCode.GDBulletObjects2= [];
gdjs.Boss_32FightCode.GDBulletObjects3= [];
gdjs.Boss_32FightCode.GDBulletObjects4= [];
gdjs.Boss_32FightCode.GDBulletObjects5= [];
gdjs.Boss_32FightCode.GDBulletObjects6= [];
gdjs.Boss_32FightCode.GDBuilding5Objects1= [];
gdjs.Boss_32FightCode.GDBuilding5Objects2= [];
gdjs.Boss_32FightCode.GDBuilding5Objects3= [];
gdjs.Boss_32FightCode.GDBuilding5Objects4= [];
gdjs.Boss_32FightCode.GDBuilding5Objects5= [];
gdjs.Boss_32FightCode.GDBuilding5Objects6= [];
gdjs.Boss_32FightCode.GDMedCenterObjects1= [];
gdjs.Boss_32FightCode.GDMedCenterObjects2= [];
gdjs.Boss_32FightCode.GDMedCenterObjects3= [];
gdjs.Boss_32FightCode.GDMedCenterObjects4= [];
gdjs.Boss_32FightCode.GDMedCenterObjects5= [];
gdjs.Boss_32FightCode.GDMedCenterObjects6= [];
gdjs.Boss_32FightCode.GDLargeTentObjects1= [];
gdjs.Boss_32FightCode.GDLargeTentObjects2= [];
gdjs.Boss_32FightCode.GDLargeTentObjects3= [];
gdjs.Boss_32FightCode.GDLargeTentObjects4= [];
gdjs.Boss_32FightCode.GDLargeTentObjects5= [];
gdjs.Boss_32FightCode.GDLargeTentObjects6= [];
gdjs.Boss_32FightCode.GDCommandCenterObjects1= [];
gdjs.Boss_32FightCode.GDCommandCenterObjects2= [];
gdjs.Boss_32FightCode.GDCommandCenterObjects3= [];
gdjs.Boss_32FightCode.GDCommandCenterObjects4= [];
gdjs.Boss_32FightCode.GDCommandCenterObjects5= [];
gdjs.Boss_32FightCode.GDCommandCenterObjects6= [];
gdjs.Boss_32FightCode.GDAreYouSureObjects1= [];
gdjs.Boss_32FightCode.GDAreYouSureObjects2= [];
gdjs.Boss_32FightCode.GDAreYouSureObjects3= [];
gdjs.Boss_32FightCode.GDAreYouSureObjects4= [];
gdjs.Boss_32FightCode.GDAreYouSureObjects5= [];
gdjs.Boss_32FightCode.GDAreYouSureObjects6= [];
gdjs.Boss_32FightCode.GDPanelAreYouSureObjects1= [];
gdjs.Boss_32FightCode.GDPanelAreYouSureObjects2= [];
gdjs.Boss_32FightCode.GDPanelAreYouSureObjects3= [];
gdjs.Boss_32FightCode.GDPanelAreYouSureObjects4= [];
gdjs.Boss_32FightCode.GDPanelAreYouSureObjects5= [];
gdjs.Boss_32FightCode.GDPanelAreYouSureObjects6= [];
gdjs.Boss_32FightCode.GDPanelYesObjects1= [];
gdjs.Boss_32FightCode.GDPanelYesObjects2= [];
gdjs.Boss_32FightCode.GDPanelYesObjects3= [];
gdjs.Boss_32FightCode.GDPanelYesObjects4= [];
gdjs.Boss_32FightCode.GDPanelYesObjects5= [];
gdjs.Boss_32FightCode.GDPanelYesObjects6= [];
gdjs.Boss_32FightCode.GDAnswerYesObjects1= [];
gdjs.Boss_32FightCode.GDAnswerYesObjects2= [];
gdjs.Boss_32FightCode.GDAnswerYesObjects3= [];
gdjs.Boss_32FightCode.GDAnswerYesObjects4= [];
gdjs.Boss_32FightCode.GDAnswerYesObjects5= [];
gdjs.Boss_32FightCode.GDAnswerYesObjects6= [];
gdjs.Boss_32FightCode.GDSpawnStarterObjects1= [];
gdjs.Boss_32FightCode.GDSpawnStarterObjects2= [];
gdjs.Boss_32FightCode.GDSpawnStarterObjects3= [];
gdjs.Boss_32FightCode.GDSpawnStarterObjects4= [];
gdjs.Boss_32FightCode.GDSpawnStarterObjects5= [];
gdjs.Boss_32FightCode.GDSpawnStarterObjects6= [];
gdjs.Boss_32FightCode.GDStarObjects1= [];
gdjs.Boss_32FightCode.GDStarObjects2= [];
gdjs.Boss_32FightCode.GDStarObjects3= [];
gdjs.Boss_32FightCode.GDStarObjects4= [];
gdjs.Boss_32FightCode.GDStarObjects5= [];
gdjs.Boss_32FightCode.GDStarObjects6= [];
gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects1= [];
gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects2= [];
gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects3= [];
gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects4= [];
gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects5= [];
gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects6= [];
gdjs.Boss_32FightCode.GDDownLeftMarkerObjects1= [];
gdjs.Boss_32FightCode.GDDownLeftMarkerObjects2= [];
gdjs.Boss_32FightCode.GDDownLeftMarkerObjects3= [];
gdjs.Boss_32FightCode.GDDownLeftMarkerObjects4= [];
gdjs.Boss_32FightCode.GDDownLeftMarkerObjects5= [];
gdjs.Boss_32FightCode.GDDownLeftMarkerObjects6= [];
gdjs.Boss_32FightCode.GDDownRightMarkerObjects1= [];
gdjs.Boss_32FightCode.GDDownRightMarkerObjects2= [];
gdjs.Boss_32FightCode.GDDownRightMarkerObjects3= [];
gdjs.Boss_32FightCode.GDDownRightMarkerObjects4= [];
gdjs.Boss_32FightCode.GDDownRightMarkerObjects5= [];
gdjs.Boss_32FightCode.GDDownRightMarkerObjects6= [];
gdjs.Boss_32FightCode.GDRightMarkerObjects1= [];
gdjs.Boss_32FightCode.GDRightMarkerObjects2= [];
gdjs.Boss_32FightCode.GDRightMarkerObjects3= [];
gdjs.Boss_32FightCode.GDRightMarkerObjects4= [];
gdjs.Boss_32FightCode.GDRightMarkerObjects5= [];
gdjs.Boss_32FightCode.GDRightMarkerObjects6= [];
gdjs.Boss_32FightCode.GDLeftMarkerObjects1= [];
gdjs.Boss_32FightCode.GDLeftMarkerObjects2= [];
gdjs.Boss_32FightCode.GDLeftMarkerObjects3= [];
gdjs.Boss_32FightCode.GDLeftMarkerObjects4= [];
gdjs.Boss_32FightCode.GDLeftMarkerObjects5= [];
gdjs.Boss_32FightCode.GDLeftMarkerObjects6= [];
gdjs.Boss_32FightCode.GDUpLeftMarkerObjects1= [];
gdjs.Boss_32FightCode.GDUpLeftMarkerObjects2= [];
gdjs.Boss_32FightCode.GDUpLeftMarkerObjects3= [];
gdjs.Boss_32FightCode.GDUpLeftMarkerObjects4= [];
gdjs.Boss_32FightCode.GDUpLeftMarkerObjects5= [];
gdjs.Boss_32FightCode.GDUpLeftMarkerObjects6= [];
gdjs.Boss_32FightCode.GDUpRightMarkerObjects1= [];
gdjs.Boss_32FightCode.GDUpRightMarkerObjects2= [];
gdjs.Boss_32FightCode.GDUpRightMarkerObjects3= [];
gdjs.Boss_32FightCode.GDUpRightMarkerObjects4= [];
gdjs.Boss_32FightCode.GDUpRightMarkerObjects5= [];
gdjs.Boss_32FightCode.GDUpRightMarkerObjects6= [];
gdjs.Boss_32FightCode.GDPlayerStatsObjects1= [];
gdjs.Boss_32FightCode.GDPlayerStatsObjects2= [];
gdjs.Boss_32FightCode.GDPlayerStatsObjects3= [];
gdjs.Boss_32FightCode.GDPlayerStatsObjects4= [];
gdjs.Boss_32FightCode.GDPlayerStatsObjects5= [];
gdjs.Boss_32FightCode.GDPlayerStatsObjects6= [];
gdjs.Boss_32FightCode.GDBossTankSpawnerObjects1= [];
gdjs.Boss_32FightCode.GDBossTankSpawnerObjects2= [];
gdjs.Boss_32FightCode.GDBossTankSpawnerObjects3= [];
gdjs.Boss_32FightCode.GDBossTankSpawnerObjects4= [];
gdjs.Boss_32FightCode.GDBossTankSpawnerObjects5= [];
gdjs.Boss_32FightCode.GDBossTankSpawnerObjects6= [];
gdjs.Boss_32FightCode.GDTransitionObjects1= [];
gdjs.Boss_32FightCode.GDTransitionObjects2= [];
gdjs.Boss_32FightCode.GDTransitionObjects3= [];
gdjs.Boss_32FightCode.GDTransitionObjects4= [];
gdjs.Boss_32FightCode.GDTransitionObjects5= [];
gdjs.Boss_32FightCode.GDTransitionObjects6= [];
gdjs.Boss_32FightCode.GDStarSpawnPointObjects1= [];
gdjs.Boss_32FightCode.GDStarSpawnPointObjects2= [];
gdjs.Boss_32FightCode.GDStarSpawnPointObjects3= [];
gdjs.Boss_32FightCode.GDStarSpawnPointObjects4= [];
gdjs.Boss_32FightCode.GDStarSpawnPointObjects5= [];
gdjs.Boss_32FightCode.GDStarSpawnPointObjects6= [];
gdjs.Boss_32FightCode.GDCollectAllStarsObjects1= [];
gdjs.Boss_32FightCode.GDCollectAllStarsObjects2= [];
gdjs.Boss_32FightCode.GDCollectAllStarsObjects3= [];
gdjs.Boss_32FightCode.GDCollectAllStarsObjects4= [];
gdjs.Boss_32FightCode.GDCollectAllStarsObjects5= [];
gdjs.Boss_32FightCode.GDCollectAllStarsObjects6= [];
gdjs.Boss_32FightCode.GDHardSpawnStarterObjects1= [];
gdjs.Boss_32FightCode.GDHardSpawnStarterObjects2= [];
gdjs.Boss_32FightCode.GDHardSpawnStarterObjects3= [];
gdjs.Boss_32FightCode.GDHardSpawnStarterObjects4= [];
gdjs.Boss_32FightCode.GDHardSpawnStarterObjects5= [];
gdjs.Boss_32FightCode.GDHardSpawnStarterObjects6= [];
gdjs.Boss_32FightCode.GDHealthPickUpObjects1= [];
gdjs.Boss_32FightCode.GDHealthPickUpObjects2= [];
gdjs.Boss_32FightCode.GDHealthPickUpObjects3= [];
gdjs.Boss_32FightCode.GDHealthPickUpObjects4= [];
gdjs.Boss_32FightCode.GDHealthPickUpObjects5= [];
gdjs.Boss_32FightCode.GDHealthPickUpObjects6= [];
gdjs.Boss_32FightCode.GDHealthUpgradeObjects1= [];
gdjs.Boss_32FightCode.GDHealthUpgradeObjects2= [];
gdjs.Boss_32FightCode.GDHealthUpgradeObjects3= [];
gdjs.Boss_32FightCode.GDHealthUpgradeObjects4= [];
gdjs.Boss_32FightCode.GDHealthUpgradeObjects5= [];
gdjs.Boss_32FightCode.GDHealthUpgradeObjects6= [];
gdjs.Boss_32FightCode.GDBossSpawnStarterObjects1= [];
gdjs.Boss_32FightCode.GDBossSpawnStarterObjects2= [];
gdjs.Boss_32FightCode.GDBossSpawnStarterObjects3= [];
gdjs.Boss_32FightCode.GDBossSpawnStarterObjects4= [];
gdjs.Boss_32FightCode.GDBossSpawnStarterObjects5= [];
gdjs.Boss_32FightCode.GDBossSpawnStarterObjects6= [];
gdjs.Boss_32FightCode.GDHealthPickUp2Objects1= [];
gdjs.Boss_32FightCode.GDHealthPickUp2Objects2= [];
gdjs.Boss_32FightCode.GDHealthPickUp2Objects3= [];
gdjs.Boss_32FightCode.GDHealthPickUp2Objects4= [];
gdjs.Boss_32FightCode.GDHealthPickUp2Objects5= [];
gdjs.Boss_32FightCode.GDHealthPickUp2Objects6= [];
gdjs.Boss_32FightCode.GDPlayerBoundaryObjects1= [];
gdjs.Boss_32FightCode.GDPlayerBoundaryObjects2= [];
gdjs.Boss_32FightCode.GDPlayerBoundaryObjects3= [];
gdjs.Boss_32FightCode.GDPlayerBoundaryObjects4= [];
gdjs.Boss_32FightCode.GDPlayerBoundaryObjects5= [];
gdjs.Boss_32FightCode.GDPlayerBoundaryObjects6= [];
gdjs.Boss_32FightCode.GDBossFightBoundaryObjects1= [];
gdjs.Boss_32FightCode.GDBossFightBoundaryObjects2= [];
gdjs.Boss_32FightCode.GDBossFightBoundaryObjects3= [];
gdjs.Boss_32FightCode.GDBossFightBoundaryObjects4= [];
gdjs.Boss_32FightCode.GDBossFightBoundaryObjects5= [];
gdjs.Boss_32FightCode.GDBossFightBoundaryObjects6= [];
gdjs.Boss_32FightCode.GDArrow2Objects1= [];
gdjs.Boss_32FightCode.GDArrow2Objects2= [];
gdjs.Boss_32FightCode.GDArrow2Objects3= [];
gdjs.Boss_32FightCode.GDArrow2Objects4= [];
gdjs.Boss_32FightCode.GDArrow2Objects5= [];
gdjs.Boss_32FightCode.GDArrow2Objects6= [];
gdjs.Boss_32FightCode.GDSpeedPowerUpObjects1= [];
gdjs.Boss_32FightCode.GDSpeedPowerUpObjects2= [];
gdjs.Boss_32FightCode.GDSpeedPowerUpObjects3= [];
gdjs.Boss_32FightCode.GDSpeedPowerUpObjects4= [];
gdjs.Boss_32FightCode.GDSpeedPowerUpObjects5= [];
gdjs.Boss_32FightCode.GDSpeedPowerUpObjects6= [];
gdjs.Boss_32FightCode.GDWooding_9595building2Objects1= [];
gdjs.Boss_32FightCode.GDWooding_9595building2Objects2= [];
gdjs.Boss_32FightCode.GDWooding_9595building2Objects3= [];
gdjs.Boss_32FightCode.GDWooding_9595building2Objects4= [];
gdjs.Boss_32FightCode.GDWooding_9595building2Objects5= [];
gdjs.Boss_32FightCode.GDWooding_9595building2Objects6= [];
gdjs.Boss_32FightCode.GDStarWayPoint2Objects1= [];
gdjs.Boss_32FightCode.GDStarWayPoint2Objects2= [];
gdjs.Boss_32FightCode.GDStarWayPoint2Objects3= [];
gdjs.Boss_32FightCode.GDStarWayPoint2Objects4= [];
gdjs.Boss_32FightCode.GDStarWayPoint2Objects5= [];
gdjs.Boss_32FightCode.GDStarWayPoint2Objects6= [];
gdjs.Boss_32FightCode.GDStarWayPoint3Objects1= [];
gdjs.Boss_32FightCode.GDStarWayPoint3Objects2= [];
gdjs.Boss_32FightCode.GDStarWayPoint3Objects3= [];
gdjs.Boss_32FightCode.GDStarWayPoint3Objects4= [];
gdjs.Boss_32FightCode.GDStarWayPoint3Objects5= [];
gdjs.Boss_32FightCode.GDStarWayPoint3Objects6= [];
gdjs.Boss_32FightCode.GDPanelResartObjects1= [];
gdjs.Boss_32FightCode.GDPanelResartObjects2= [];
gdjs.Boss_32FightCode.GDPanelResartObjects3= [];
gdjs.Boss_32FightCode.GDPanelResartObjects4= [];
gdjs.Boss_32FightCode.GDPanelResartObjects5= [];
gdjs.Boss_32FightCode.GDPanelResartObjects6= [];
gdjs.Boss_32FightCode.GDPanelObjects1= [];
gdjs.Boss_32FightCode.GDPanelObjects2= [];
gdjs.Boss_32FightCode.GDPanelObjects3= [];
gdjs.Boss_32FightCode.GDPanelObjects4= [];
gdjs.Boss_32FightCode.GDPanelObjects5= [];
gdjs.Boss_32FightCode.GDPanelObjects6= [];
gdjs.Boss_32FightCode.GDBackObjects1= [];
gdjs.Boss_32FightCode.GDBackObjects2= [];
gdjs.Boss_32FightCode.GDBackObjects3= [];
gdjs.Boss_32FightCode.GDBackObjects4= [];
gdjs.Boss_32FightCode.GDBackObjects5= [];
gdjs.Boss_32FightCode.GDBackObjects6= [];
gdjs.Boss_32FightCode.GDPlayObjects1= [];
gdjs.Boss_32FightCode.GDPlayObjects2= [];
gdjs.Boss_32FightCode.GDPlayObjects3= [];
gdjs.Boss_32FightCode.GDPlayObjects4= [];
gdjs.Boss_32FightCode.GDPlayObjects5= [];
gdjs.Boss_32FightCode.GDPlayObjects6= [];
gdjs.Boss_32FightCode.GDSoundONObjects1= [];
gdjs.Boss_32FightCode.GDSoundONObjects2= [];
gdjs.Boss_32FightCode.GDSoundONObjects3= [];
gdjs.Boss_32FightCode.GDSoundONObjects4= [];
gdjs.Boss_32FightCode.GDSoundONObjects5= [];
gdjs.Boss_32FightCode.GDSoundONObjects6= [];
gdjs.Boss_32FightCode.GDSoundOffObjects1= [];
gdjs.Boss_32FightCode.GDSoundOffObjects2= [];
gdjs.Boss_32FightCode.GDSoundOffObjects3= [];
gdjs.Boss_32FightCode.GDSoundOffObjects4= [];
gdjs.Boss_32FightCode.GDSoundOffObjects5= [];
gdjs.Boss_32FightCode.GDSoundOffObjects6= [];
gdjs.Boss_32FightCode.GDHomeObjects1= [];
gdjs.Boss_32FightCode.GDHomeObjects2= [];
gdjs.Boss_32FightCode.GDHomeObjects3= [];
gdjs.Boss_32FightCode.GDHomeObjects4= [];
gdjs.Boss_32FightCode.GDHomeObjects5= [];
gdjs.Boss_32FightCode.GDHomeObjects6= [];
gdjs.Boss_32FightCode.GDQuitObjects1= [];
gdjs.Boss_32FightCode.GDQuitObjects2= [];
gdjs.Boss_32FightCode.GDQuitObjects3= [];
gdjs.Boss_32FightCode.GDQuitObjects4= [];
gdjs.Boss_32FightCode.GDQuitObjects5= [];
gdjs.Boss_32FightCode.GDQuitObjects6= [];
gdjs.Boss_32FightCode.GDPanelHomeObjects1= [];
gdjs.Boss_32FightCode.GDPanelHomeObjects2= [];
gdjs.Boss_32FightCode.GDPanelHomeObjects3= [];
gdjs.Boss_32FightCode.GDPanelHomeObjects4= [];
gdjs.Boss_32FightCode.GDPanelHomeObjects5= [];
gdjs.Boss_32FightCode.GDPanelHomeObjects6= [];
gdjs.Boss_32FightCode.GDPanelPlayObjects1= [];
gdjs.Boss_32FightCode.GDPanelPlayObjects2= [];
gdjs.Boss_32FightCode.GDPanelPlayObjects3= [];
gdjs.Boss_32FightCode.GDPanelPlayObjects4= [];
gdjs.Boss_32FightCode.GDPanelPlayObjects5= [];
gdjs.Boss_32FightCode.GDPanelPlayObjects6= [];
gdjs.Boss_32FightCode.GDUICornerObjects1= [];
gdjs.Boss_32FightCode.GDUICornerObjects2= [];
gdjs.Boss_32FightCode.GDUICornerObjects3= [];
gdjs.Boss_32FightCode.GDUICornerObjects4= [];
gdjs.Boss_32FightCode.GDUICornerObjects5= [];
gdjs.Boss_32FightCode.GDUICornerObjects6= [];
gdjs.Boss_32FightCode.GDSettingsObjects1= [];
gdjs.Boss_32FightCode.GDSettingsObjects2= [];
gdjs.Boss_32FightCode.GDSettingsObjects3= [];
gdjs.Boss_32FightCode.GDSettingsObjects4= [];
gdjs.Boss_32FightCode.GDSettingsObjects5= [];
gdjs.Boss_32FightCode.GDSettingsObjects6= [];
gdjs.Boss_32FightCode.GDHeaderObjects1= [];
gdjs.Boss_32FightCode.GDHeaderObjects2= [];
gdjs.Boss_32FightCode.GDHeaderObjects3= [];
gdjs.Boss_32FightCode.GDHeaderObjects4= [];
gdjs.Boss_32FightCode.GDHeaderObjects5= [];
gdjs.Boss_32FightCode.GDHeaderObjects6= [];
gdjs.Boss_32FightCode.GDPanelLevelsObjects1= [];
gdjs.Boss_32FightCode.GDPanelLevelsObjects2= [];
gdjs.Boss_32FightCode.GDPanelLevelsObjects3= [];
gdjs.Boss_32FightCode.GDPanelLevelsObjects4= [];
gdjs.Boss_32FightCode.GDPanelLevelsObjects5= [];
gdjs.Boss_32FightCode.GDPanelLevelsObjects6= [];
gdjs.Boss_32FightCode.GDLevelsObjects1= [];
gdjs.Boss_32FightCode.GDLevelsObjects2= [];
gdjs.Boss_32FightCode.GDLevelsObjects3= [];
gdjs.Boss_32FightCode.GDLevelsObjects4= [];
gdjs.Boss_32FightCode.GDLevelsObjects5= [];
gdjs.Boss_32FightCode.GDLevelsObjects6= [];
gdjs.Boss_32FightCode.GDLevelCompletedObjects1= [];
gdjs.Boss_32FightCode.GDLevelCompletedObjects2= [];
gdjs.Boss_32FightCode.GDLevelCompletedObjects3= [];
gdjs.Boss_32FightCode.GDLevelCompletedObjects4= [];
gdjs.Boss_32FightCode.GDLevelCompletedObjects5= [];
gdjs.Boss_32FightCode.GDLevelCompletedObjects6= [];
gdjs.Boss_32FightCode.GDGameOverObjects1= [];
gdjs.Boss_32FightCode.GDGameOverObjects2= [];
gdjs.Boss_32FightCode.GDGameOverObjects3= [];
gdjs.Boss_32FightCode.GDGameOverObjects4= [];
gdjs.Boss_32FightCode.GDGameOverObjects5= [];
gdjs.Boss_32FightCode.GDGameOverObjects6= [];
gdjs.Boss_32FightCode.GDRestartObjects1= [];
gdjs.Boss_32FightCode.GDRestartObjects2= [];
gdjs.Boss_32FightCode.GDRestartObjects3= [];
gdjs.Boss_32FightCode.GDRestartObjects4= [];
gdjs.Boss_32FightCode.GDRestartObjects5= [];
gdjs.Boss_32FightCode.GDRestartObjects6= [];
gdjs.Boss_32FightCode.GDShootingTypePanelObjects1= [];
gdjs.Boss_32FightCode.GDShootingTypePanelObjects2= [];
gdjs.Boss_32FightCode.GDShootingTypePanelObjects3= [];
gdjs.Boss_32FightCode.GDShootingTypePanelObjects4= [];
gdjs.Boss_32FightCode.GDShootingTypePanelObjects5= [];
gdjs.Boss_32FightCode.GDShootingTypePanelObjects6= [];
gdjs.Boss_32FightCode.GDPanelCursorAimingObjects1= [];
gdjs.Boss_32FightCode.GDPanelCursorAimingObjects2= [];
gdjs.Boss_32FightCode.GDPanelCursorAimingObjects3= [];
gdjs.Boss_32FightCode.GDPanelCursorAimingObjects4= [];
gdjs.Boss_32FightCode.GDPanelCursorAimingObjects5= [];
gdjs.Boss_32FightCode.GDPanelCursorAimingObjects6= [];
gdjs.Boss_32FightCode.GDPanelEightDirectionAimingObjects1= [];
gdjs.Boss_32FightCode.GDPanelEightDirectionAimingObjects2= [];
gdjs.Boss_32FightCode.GDPanelEightDirectionAimingObjects3= [];
gdjs.Boss_32FightCode.GDPanelEightDirectionAimingObjects4= [];
gdjs.Boss_32FightCode.GDPanelEightDirectionAimingObjects5= [];
gdjs.Boss_32FightCode.GDPanelEightDirectionAimingObjects6= [];
gdjs.Boss_32FightCode.GDCursorAimingObjects1= [];
gdjs.Boss_32FightCode.GDCursorAimingObjects2= [];
gdjs.Boss_32FightCode.GDCursorAimingObjects3= [];
gdjs.Boss_32FightCode.GDCursorAimingObjects4= [];
gdjs.Boss_32FightCode.GDCursorAimingObjects5= [];
gdjs.Boss_32FightCode.GDCursorAimingObjects6= [];
gdjs.Boss_32FightCode.GDEightDirectionAimingObjects1= [];
gdjs.Boss_32FightCode.GDEightDirectionAimingObjects2= [];
gdjs.Boss_32FightCode.GDEightDirectionAimingObjects3= [];
gdjs.Boss_32FightCode.GDEightDirectionAimingObjects4= [];
gdjs.Boss_32FightCode.GDEightDirectionAimingObjects5= [];
gdjs.Boss_32FightCode.GDEightDirectionAimingObjects6= [];
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1= [];
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2= [];
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3= [];
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4= [];
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5= [];
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects6= [];
gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects1= [];
gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects2= [];
gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3= [];
gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects4= [];
gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects5= [];
gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects6= [];
gdjs.Boss_32FightCode.GDPauseObjects1= [];
gdjs.Boss_32FightCode.GDPauseObjects2= [];
gdjs.Boss_32FightCode.GDPauseObjects3= [];
gdjs.Boss_32FightCode.GDPauseObjects4= [];
gdjs.Boss_32FightCode.GDPauseObjects5= [];
gdjs.Boss_32FightCode.GDPauseObjects6= [];
gdjs.Boss_32FightCode.GDPanelResultsObjects1= [];
gdjs.Boss_32FightCode.GDPanelResultsObjects2= [];
gdjs.Boss_32FightCode.GDPanelResultsObjects3= [];
gdjs.Boss_32FightCode.GDPanelResultsObjects4= [];
gdjs.Boss_32FightCode.GDPanelResultsObjects5= [];
gdjs.Boss_32FightCode.GDPanelResultsObjects6= [];
gdjs.Boss_32FightCode.GDPanelTimeObjects1= [];
gdjs.Boss_32FightCode.GDPanelTimeObjects2= [];
gdjs.Boss_32FightCode.GDPanelTimeObjects3= [];
gdjs.Boss_32FightCode.GDPanelTimeObjects4= [];
gdjs.Boss_32FightCode.GDPanelTimeObjects5= [];
gdjs.Boss_32FightCode.GDPanelTimeObjects6= [];
gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects1= [];
gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects2= [];
gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects3= [];
gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects4= [];
gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects5= [];
gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects6= [];
gdjs.Boss_32FightCode.GDPanelDamageTakenObjects1= [];
gdjs.Boss_32FightCode.GDPanelDamageTakenObjects2= [];
gdjs.Boss_32FightCode.GDPanelDamageTakenObjects3= [];
gdjs.Boss_32FightCode.GDPanelDamageTakenObjects4= [];
gdjs.Boss_32FightCode.GDPanelDamageTakenObjects5= [];
gdjs.Boss_32FightCode.GDPanelDamageTakenObjects6= [];
gdjs.Boss_32FightCode.GDResultsObjects1= [];
gdjs.Boss_32FightCode.GDResultsObjects2= [];
gdjs.Boss_32FightCode.GDResultsObjects3= [];
gdjs.Boss_32FightCode.GDResultsObjects4= [];
gdjs.Boss_32FightCode.GDResultsObjects5= [];
gdjs.Boss_32FightCode.GDResultsObjects6= [];
gdjs.Boss_32FightCode.GDTimeObjects1= [];
gdjs.Boss_32FightCode.GDTimeObjects2= [];
gdjs.Boss_32FightCode.GDTimeObjects3= [];
gdjs.Boss_32FightCode.GDTimeObjects4= [];
gdjs.Boss_32FightCode.GDTimeObjects5= [];
gdjs.Boss_32FightCode.GDTimeObjects6= [];
gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects1= [];
gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects2= [];
gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects3= [];
gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects4= [];
gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects5= [];
gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects6= [];
gdjs.Boss_32FightCode.GDAttempsObjects1= [];
gdjs.Boss_32FightCode.GDAttempsObjects2= [];
gdjs.Boss_32FightCode.GDAttempsObjects3= [];
gdjs.Boss_32FightCode.GDAttempsObjects4= [];
gdjs.Boss_32FightCode.GDAttempsObjects5= [];
gdjs.Boss_32FightCode.GDAttempsObjects6= [];
gdjs.Boss_32FightCode.GDDamage_9595TakenObjects1= [];
gdjs.Boss_32FightCode.GDDamage_9595TakenObjects2= [];
gdjs.Boss_32FightCode.GDDamage_9595TakenObjects3= [];
gdjs.Boss_32FightCode.GDDamage_9595TakenObjects4= [];
gdjs.Boss_32FightCode.GDDamage_9595TakenObjects5= [];
gdjs.Boss_32FightCode.GDDamage_9595TakenObjects6= [];
gdjs.Boss_32FightCode.GDHeader2Objects1= [];
gdjs.Boss_32FightCode.GDHeader2Objects2= [];
gdjs.Boss_32FightCode.GDHeader2Objects3= [];
gdjs.Boss_32FightCode.GDHeader2Objects4= [];
gdjs.Boss_32FightCode.GDHeader2Objects5= [];
gdjs.Boss_32FightCode.GDHeader2Objects6= [];
gdjs.Boss_32FightCode.GDPanelNextLevelObjects1= [];
gdjs.Boss_32FightCode.GDPanelNextLevelObjects2= [];
gdjs.Boss_32FightCode.GDPanelNextLevelObjects3= [];
gdjs.Boss_32FightCode.GDPanelNextLevelObjects4= [];
gdjs.Boss_32FightCode.GDPanelNextLevelObjects5= [];
gdjs.Boss_32FightCode.GDPanelNextLevelObjects6= [];
gdjs.Boss_32FightCode.GDPlay2Objects1= [];
gdjs.Boss_32FightCode.GDPlay2Objects2= [];
gdjs.Boss_32FightCode.GDPlay2Objects3= [];
gdjs.Boss_32FightCode.GDPlay2Objects4= [];
gdjs.Boss_32FightCode.GDPlay2Objects5= [];
gdjs.Boss_32FightCode.GDPlay2Objects6= [];
gdjs.Boss_32FightCode.GDHome2Objects1= [];
gdjs.Boss_32FightCode.GDHome2Objects2= [];
gdjs.Boss_32FightCode.GDHome2Objects3= [];
gdjs.Boss_32FightCode.GDHome2Objects4= [];
gdjs.Boss_32FightCode.GDHome2Objects5= [];
gdjs.Boss_32FightCode.GDHome2Objects6= [];
gdjs.Boss_32FightCode.GDArrowObjects1= [];
gdjs.Boss_32FightCode.GDArrowObjects2= [];
gdjs.Boss_32FightCode.GDArrowObjects3= [];
gdjs.Boss_32FightCode.GDArrowObjects4= [];
gdjs.Boss_32FightCode.GDArrowObjects5= [];
gdjs.Boss_32FightCode.GDArrowObjects6= [];
gdjs.Boss_32FightCode.GDPauseButtonObjects1= [];
gdjs.Boss_32FightCode.GDPauseButtonObjects2= [];
gdjs.Boss_32FightCode.GDPauseButtonObjects3= [];
gdjs.Boss_32FightCode.GDPauseButtonObjects4= [];
gdjs.Boss_32FightCode.GDPauseButtonObjects5= [];
gdjs.Boss_32FightCode.GDPauseButtonObjects6= [];
gdjs.Boss_32FightCode.GDRestartButtonObjects1= [];
gdjs.Boss_32FightCode.GDRestartButtonObjects2= [];
gdjs.Boss_32FightCode.GDRestartButtonObjects3= [];
gdjs.Boss_32FightCode.GDRestartButtonObjects4= [];
gdjs.Boss_32FightCode.GDRestartButtonObjects5= [];
gdjs.Boss_32FightCode.GDRestartButtonObjects6= [];
gdjs.Boss_32FightCode.GDResumeButtonObjects1= [];
gdjs.Boss_32FightCode.GDResumeButtonObjects2= [];
gdjs.Boss_32FightCode.GDResumeButtonObjects3= [];
gdjs.Boss_32FightCode.GDResumeButtonObjects4= [];
gdjs.Boss_32FightCode.GDResumeButtonObjects5= [];
gdjs.Boss_32FightCode.GDResumeButtonObjects6= [];
gdjs.Boss_32FightCode.GDPausedTitleObjects1= [];
gdjs.Boss_32FightCode.GDPausedTitleObjects2= [];
gdjs.Boss_32FightCode.GDPausedTitleObjects3= [];
gdjs.Boss_32FightCode.GDPausedTitleObjects4= [];
gdjs.Boss_32FightCode.GDPausedTitleObjects5= [];
gdjs.Boss_32FightCode.GDPausedTitleObjects6= [];
gdjs.Boss_32FightCode.GDTutorialButtonObjects1= [];
gdjs.Boss_32FightCode.GDTutorialButtonObjects2= [];
gdjs.Boss_32FightCode.GDTutorialButtonObjects3= [];
gdjs.Boss_32FightCode.GDTutorialButtonObjects4= [];
gdjs.Boss_32FightCode.GDTutorialButtonObjects5= [];
gdjs.Boss_32FightCode.GDTutorialButtonObjects6= [];
gdjs.Boss_32FightCode.GDTutorialBackButtonObjects1= [];
gdjs.Boss_32FightCode.GDTutorialBackButtonObjects2= [];
gdjs.Boss_32FightCode.GDTutorialBackButtonObjects3= [];
gdjs.Boss_32FightCode.GDTutorialBackButtonObjects4= [];
gdjs.Boss_32FightCode.GDTutorialBackButtonObjects5= [];
gdjs.Boss_32FightCode.GDTutorialBackButtonObjects6= [];
gdjs.Boss_32FightCode.GDTutorialTitleObjects1= [];
gdjs.Boss_32FightCode.GDTutorialTitleObjects2= [];
gdjs.Boss_32FightCode.GDTutorialTitleObjects3= [];
gdjs.Boss_32FightCode.GDTutorialTitleObjects4= [];
gdjs.Boss_32FightCode.GDTutorialTitleObjects5= [];
gdjs.Boss_32FightCode.GDTutorialTitleObjects6= [];
gdjs.Boss_32FightCode.GDTutorialTextObjects1= [];
gdjs.Boss_32FightCode.GDTutorialTextObjects2= [];
gdjs.Boss_32FightCode.GDTutorialTextObjects3= [];
gdjs.Boss_32FightCode.GDTutorialTextObjects4= [];
gdjs.Boss_32FightCode.GDTutorialTextObjects5= [];
gdjs.Boss_32FightCode.GDTutorialTextObjects6= [];
gdjs.Boss_32FightCode.GDTutorialPanelObjects1= [];
gdjs.Boss_32FightCode.GDTutorialPanelObjects2= [];
gdjs.Boss_32FightCode.GDTutorialPanelObjects3= [];
gdjs.Boss_32FightCode.GDTutorialPanelObjects4= [];
gdjs.Boss_32FightCode.GDTutorialPanelObjects5= [];
gdjs.Boss_32FightCode.GDTutorialPanelObjects6= [];
gdjs.Boss_32FightCode.GDLogoObjects1= [];
gdjs.Boss_32FightCode.GDLogoObjects2= [];
gdjs.Boss_32FightCode.GDLogoObjects3= [];
gdjs.Boss_32FightCode.GDLogoObjects4= [];
gdjs.Boss_32FightCode.GDLogoObjects5= [];
gdjs.Boss_32FightCode.GDLogoObjects6= [];
gdjs.Boss_32FightCode.GDTextOnlyLogoObjects1= [];
gdjs.Boss_32FightCode.GDTextOnlyLogoObjects2= [];
gdjs.Boss_32FightCode.GDTextOnlyLogoObjects3= [];
gdjs.Boss_32FightCode.GDTextOnlyLogoObjects4= [];
gdjs.Boss_32FightCode.GDTextOnlyLogoObjects5= [];
gdjs.Boss_32FightCode.GDTextOnlyLogoObjects6= [];


gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPanelPlayObjects2Objects = Hashtable.newFrom({"PanelPlay": gdjs.Boss_32FightCode.GDPanelPlayObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPanelPlayObjects2Objects = Hashtable.newFrom({"PanelPlay": gdjs.Boss_32FightCode.GDPanelPlayObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPanelResartObjects2Objects = Hashtable.newFrom({"PanelResart": gdjs.Boss_32FightCode.GDPanelResartObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPauseObjects2Objects = Hashtable.newFrom({"Pause": gdjs.Boss_32FightCode.GDPauseObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPanelHomeObjects2Objects = Hashtable.newFrom({"PanelHome": gdjs.Boss_32FightCode.GDPanelHomeObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPanelYesObjects2Objects = Hashtable.newFrom({"PanelYes": gdjs.Boss_32FightCode.GDPanelYesObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDSoundOffObjects2Objects = Hashtable.newFrom({"SoundOff": gdjs.Boss_32FightCode.GDSoundOffObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDSoundONObjects2Objects = Hashtable.newFrom({"SoundON": gdjs.Boss_32FightCode.GDSoundONObjects2});
gdjs.Boss_32FightCode.asyncCallback29878868 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Boss_32FightCode.localVariables);
gdjs.copyArray(runtimeScene.getObjects("Attemps"), gdjs.Boss_32FightCode.GDAttempsObjects3);
gdjs.copyArray(runtimeScene.getObjects("Damage_Taken"), gdjs.Boss_32FightCode.GDDamage_9595TakenObjects3);
gdjs.copyArray(runtimeScene.getObjects("Enemies_Defeated"), gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects3);
gdjs.copyArray(runtimeScene.getObjects("Header2"), gdjs.Boss_32FightCode.GDHeader2Objects3);
gdjs.copyArray(runtimeScene.getObjects("Home2"), gdjs.Boss_32FightCode.GDHome2Objects3);
gdjs.copyArray(runtimeScene.getObjects("PanelDamageTaken"), gdjs.Boss_32FightCode.GDPanelDamageTakenObjects3);
gdjs.copyArray(runtimeScene.getObjects("PanelEnemiesDefeated"), gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects3);
gdjs.copyArray(runtimeScene.getObjects("PanelNextLevel"), gdjs.Boss_32FightCode.GDPanelNextLevelObjects3);
gdjs.copyArray(runtimeScene.getObjects("PanelResults"), gdjs.Boss_32FightCode.GDPanelResultsObjects3);
gdjs.copyArray(runtimeScene.getObjects("PanelTime"), gdjs.Boss_32FightCode.GDPanelTimeObjects3);
gdjs.copyArray(runtimeScene.getObjects("Play2"), gdjs.Boss_32FightCode.GDPlay2Objects3);
gdjs.copyArray(runtimeScene.getObjects("Results"), gdjs.Boss_32FightCode.GDResultsObjects3);
gdjs.copyArray(runtimeScene.getObjects("Time"), gdjs.Boss_32FightCode.GDTimeObjects3);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDResultsObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDResultsObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDTimeObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDTimeObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDAttempsObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDAttempsObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDDamage_9595TakenObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDDamage_9595TakenObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelTimeObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelTimeObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelResultsObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelResultsObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelDamageTakenObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelDamageTakenObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDHeader2Objects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDHeader2Objects3[i].hide(false);
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelNextLevelObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelNextLevelObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPlay2Objects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlay2Objects3[i].hide(false);
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDHome2Objects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDHome2Objects3[i].hide(false);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(3);
}
{gdjs.evtTools.leaderboards.savePlayerScore(runtimeScene, "ea6d233d-b34b-4908-8801-f919ed6cdf49", gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(4)), gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(5))));
}
gdjs.Boss_32FightCode.localVariables.length = 0;
}
gdjs.Boss_32FightCode.idToCallbackMap.set(29878868, gdjs.Boss_32FightCode.asyncCallback29878868);
gdjs.Boss_32FightCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Boss_32FightCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.Boss_32FightCode.asyncCallback29878868(runtimeScene, asyncObjectsList)), 29878868, asyncObjectsList);
}
}

}


};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPanelNextLevelObjects2Objects = Hashtable.newFrom({"PanelNextLevel": gdjs.Boss_32FightCode.GDPanelNextLevelObjects2});
gdjs.Boss_32FightCode.asyncCallback29886172 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Boss_32FightCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "StartScreen", false);
}
gdjs.Boss_32FightCode.localVariables.length = 0;
}
gdjs.Boss_32FightCode.idToCallbackMap.set(29886172, gdjs.Boss_32FightCode.asyncCallback29886172);
gdjs.Boss_32FightCode.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Boss_32FightCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Boss_32FightCode.asyncCallback29886172(runtimeScene, asyncObjectsList)), 29886172, asyncObjectsList);
}
}

}


};gdjs.Boss_32FightCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "2. Engines of War (Loop).mp3", true, 25, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("AnswerYes"), gdjs.Boss_32FightCode.GDAnswerYesObjects2);
gdjs.copyArray(runtimeScene.getObjects("AreYouSure"), gdjs.Boss_32FightCode.GDAreYouSureObjects2);
gdjs.copyArray(runtimeScene.getObjects("Attemps"), gdjs.Boss_32FightCode.GDAttempsObjects2);
gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.Boss_32FightCode.GDBackObjects2);
gdjs.copyArray(runtimeScene.getObjects("BossFightBoundary"), gdjs.Boss_32FightCode.GDBossFightBoundaryObjects2);
gdjs.copyArray(runtimeScene.getObjects("BossSpawnStarter"), gdjs.Boss_32FightCode.GDBossSpawnStarterObjects2);
gdjs.copyArray(runtimeScene.getObjects("BossTankSpawner"), gdjs.Boss_32FightCode.GDBossTankSpawnerObjects2);
gdjs.copyArray(runtimeScene.getObjects("Damage_Taken"), gdjs.Boss_32FightCode.GDDamage_9595TakenObjects2);
gdjs.copyArray(runtimeScene.getObjects("DownLeftMarker"), gdjs.Boss_32FightCode.GDDownLeftMarkerObjects2);
gdjs.copyArray(runtimeScene.getObjects("DownMarker"), gdjs.Boss_32FightCode.GDDownMarkerObjects2);
gdjs.copyArray(runtimeScene.getObjects("DownRightMarker"), gdjs.Boss_32FightCode.GDDownRightMarkerObjects2);
gdjs.copyArray(runtimeScene.getObjects("Enemies_Defeated"), gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects2);
gdjs.copyArray(runtimeScene.getObjects("EnemySpawnCheckPoint"), gdjs.Boss_32FightCode.GDEnemySpawnCheckPointObjects2);
gdjs.copyArray(runtimeScene.getObjects("Enemy_spawner"), gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects2);
gdjs.copyArray(runtimeScene.getObjects("HardSpawnStarter"), gdjs.Boss_32FightCode.GDHardSpawnStarterObjects2);
gdjs.copyArray(runtimeScene.getObjects("Hard_Tank_Spawner"), gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects2);
gdjs.copyArray(runtimeScene.getObjects("Header2"), gdjs.Boss_32FightCode.GDHeader2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Home"), gdjs.Boss_32FightCode.GDHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("Home2"), gdjs.Boss_32FightCode.GDHome2Objects2);
gdjs.copyArray(runtimeScene.getObjects("LeftMarker"), gdjs.Boss_32FightCode.GDLeftMarkerObjects2);
gdjs.copyArray(runtimeScene.getObjects("LevelCompleted"), gdjs.Boss_32FightCode.GDLevelCompletedObjects2);
gdjs.copyArray(runtimeScene.getObjects("Panel"), gdjs.Boss_32FightCode.GDPanelObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelAreYouSure"), gdjs.Boss_32FightCode.GDPanelAreYouSureObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelDamageTaken"), gdjs.Boss_32FightCode.GDPanelDamageTakenObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelEnemiesDefeated"), gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelHome"), gdjs.Boss_32FightCode.GDPanelHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelNextLevel"), gdjs.Boss_32FightCode.GDPanelNextLevelObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelPlay"), gdjs.Boss_32FightCode.GDPanelPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelResart"), gdjs.Boss_32FightCode.GDPanelResartObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelResults"), gdjs.Boss_32FightCode.GDPanelResultsObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelTime"), gdjs.Boss_32FightCode.GDPanelTimeObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelYes"), gdjs.Boss_32FightCode.GDPanelYesObjects2);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.Boss_32FightCode.GDPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("Play2"), gdjs.Boss_32FightCode.GDPlay2Objects2);
gdjs.copyArray(runtimeScene.getObjects("PlayerBoundary"), gdjs.Boss_32FightCode.GDPlayerBoundaryObjects2);
gdjs.copyArray(runtimeScene.getObjects("Restart"), gdjs.Boss_32FightCode.GDRestartObjects2);
gdjs.copyArray(runtimeScene.getObjects("Results"), gdjs.Boss_32FightCode.GDResultsObjects2);
gdjs.copyArray(runtimeScene.getObjects("RightMarker"), gdjs.Boss_32FightCode.GDRightMarkerObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundON"), gdjs.Boss_32FightCode.GDSoundONObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundOff"), gdjs.Boss_32FightCode.GDSoundOffObjects2);
gdjs.copyArray(runtimeScene.getObjects("SpawnStarter"), gdjs.Boss_32FightCode.GDSpawnStarterObjects2);
gdjs.copyArray(runtimeScene.getObjects("StarSpawnPoint"), gdjs.Boss_32FightCode.GDStarSpawnPointObjects2);
gdjs.copyArray(runtimeScene.getObjects("StarWayPoint1"), gdjs.Boss_32FightCode.GDStarWayPoint1Objects2);
gdjs.copyArray(runtimeScene.getObjects("StarWayPoint2"), gdjs.Boss_32FightCode.GDStarWayPoint2Objects2);
gdjs.copyArray(runtimeScene.getObjects("StarWayPoint3"), gdjs.Boss_32FightCode.GDStarWayPoint3Objects2);
gdjs.copyArray(runtimeScene.getObjects("Time"), gdjs.Boss_32FightCode.GDTimeObjects2);
gdjs.copyArray(runtimeScene.getObjects("Transition"), gdjs.Boss_32FightCode.GDTransitionObjects2);
gdjs.copyArray(runtimeScene.getObjects("UpLeftMarker"), gdjs.Boss_32FightCode.GDUpLeftMarkerObjects2);
gdjs.copyArray(runtimeScene.getObjects("UpMarker"), gdjs.Boss_32FightCode.GDUpMarkerObjects2);
gdjs.copyArray(runtimeScene.getObjects("UpRightMarker"), gdjs.Boss_32FightCode.GDUpRightMarkerObjects2);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDHomeObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDHomeObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDBackObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDBackObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDSoundONObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDSoundONObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDSoundOffObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDSoundOffObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelHomeObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelHomeObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelResartObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelResartObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelPlayObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelPlayObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDRestartObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDRestartObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelYesObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelYesObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelAreYouSureObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelAreYouSureObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDAreYouSureObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDAreYouSureObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDAnswerYesObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDAnswerYesObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDTransitionObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDTransitionObjects2[i].getBehavior("FlashTransitionPainter").PaintEffect("C8C8C8", 1, "Flash", "Backward", 0, null);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDLevelCompletedObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDLevelCompletedObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemySpawnCheckPointObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemySpawnCheckPointObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDDownMarkerObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDDownMarkerObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDStarWayPoint1Objects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDStarWayPoint1Objects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDUpMarkerObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDUpMarkerObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDDownLeftMarkerObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDDownLeftMarkerObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDSpawnStarterObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDSpawnStarterObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDDownRightMarkerObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDDownRightMarkerObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDRightMarkerObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDRightMarkerObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDLeftMarkerObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDLeftMarkerObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDUpRightMarkerObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDUpRightMarkerObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDUpLeftMarkerObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDUpLeftMarkerObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDBossTankSpawnerObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDBossTankSpawnerObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDStarSpawnPointObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDStarSpawnPointObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDHardSpawnStarterObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDHardSpawnStarterObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDBossSpawnStarterObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDBossSpawnStarterObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayerBoundaryObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayerBoundaryObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDBossFightBoundaryObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDBossFightBoundaryObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDStarWayPoint2Objects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDStarWayPoint2Objects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDStarWayPoint3Objects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDStarWayPoint3Objects2[i].hide();
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDResultsObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDResultsObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDTimeObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDTimeObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDAttempsObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDAttempsObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDDamage_9595TakenObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDDamage_9595TakenObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelTimeObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelTimeObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelResultsObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelResultsObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelDamageTakenObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelDamageTakenObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDHeader2Objects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDHeader2Objects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelNextLevelObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelNextLevelObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPlay2Objects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlay2Objects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDHome2Objects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDHome2Objects2[i].hide();
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Time");
}
{gdjs.evtsExt__CameraShake__SetLayerShakable.func(runtimeScene, true, "", null);
}
{gdjs.evtsExt__CameraShake__SetLayerShakable.func(runtimeScene, true, "Ground Layer", null);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.Boss_32FightCode.GDBackObjects2);
gdjs.copyArray(runtimeScene.getObjects("Home"), gdjs.Boss_32FightCode.GDHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("Panel"), gdjs.Boss_32FightCode.GDPanelObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelHome"), gdjs.Boss_32FightCode.GDPanelHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelPlay"), gdjs.Boss_32FightCode.GDPanelPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelResart"), gdjs.Boss_32FightCode.GDPanelResartObjects2);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.Boss_32FightCode.GDPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("Restart"), gdjs.Boss_32FightCode.GDRestartObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundON"), gdjs.Boss_32FightCode.GDSoundONObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundOff"), gdjs.Boss_32FightCode.GDSoundOffObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPanelPlayObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDHomeObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDHomeObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDHomeObjects2[k] = gdjs.Boss_32FightCode.GDHomeObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDHomeObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDBackObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDBackObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDBackObjects2[k] = gdjs.Boss_32FightCode.GDBackObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDBackObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelObjects2[k] = gdjs.Boss_32FightCode.GDPanelObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayObjects2[k] = gdjs.Boss_32FightCode.GDPlayObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDSoundONObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDSoundONObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDSoundONObjects2[k] = gdjs.Boss_32FightCode.GDSoundONObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDSoundONObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDSoundOffObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDSoundOffObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDSoundOffObjects2[k] = gdjs.Boss_32FightCode.GDSoundOffObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDSoundOffObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelHomeObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelHomeObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelHomeObjects2[k] = gdjs.Boss_32FightCode.GDPanelHomeObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelHomeObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelResartObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelResartObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelResartObjects2[k] = gdjs.Boss_32FightCode.GDPanelResartObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelResartObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelPlayObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelPlayObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelPlayObjects2[k] = gdjs.Boss_32FightCode.GDPanelPlayObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelPlayObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDRestartObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDRestartObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDRestartObjects2[k] = gdjs.Boss_32FightCode.GDRestartObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDRestartObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(29871948);
}
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("AnswerYes"), gdjs.Boss_32FightCode.GDAnswerYesObjects2);
gdjs.copyArray(runtimeScene.getObjects("AreYouSure"), gdjs.Boss_32FightCode.GDAreYouSureObjects2);
/* Reuse gdjs.Boss_32FightCode.GDBackObjects2 */
/* Reuse gdjs.Boss_32FightCode.GDHomeObjects2 */
/* Reuse gdjs.Boss_32FightCode.GDPanelObjects2 */
gdjs.copyArray(runtimeScene.getObjects("PanelAreYouSure"), gdjs.Boss_32FightCode.GDPanelAreYouSureObjects2);
/* Reuse gdjs.Boss_32FightCode.GDPanelHomeObjects2 */
/* Reuse gdjs.Boss_32FightCode.GDPanelPlayObjects2 */
/* Reuse gdjs.Boss_32FightCode.GDPanelResartObjects2 */
gdjs.copyArray(runtimeScene.getObjects("PanelYes"), gdjs.Boss_32FightCode.GDPanelYesObjects2);
/* Reuse gdjs.Boss_32FightCode.GDPlayObjects2 */
/* Reuse gdjs.Boss_32FightCode.GDRestartObjects2 */
/* Reuse gdjs.Boss_32FightCode.GDSoundONObjects2 */
/* Reuse gdjs.Boss_32FightCode.GDSoundOffObjects2 */
{gdjs.evtTools.runtimeScene.setTimeScale(runtimeScene, 1);
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDHomeObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDHomeObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDBackObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDBackObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDSoundONObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDSoundONObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDSoundOffObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDSoundOffObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelHomeObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelHomeObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelResartObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelResartObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelPlayObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelPlayObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDRestartObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDRestartObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelYesObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelYesObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelAreYouSureObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelAreYouSureObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDAreYouSureObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDAreYouSureObjects2[i].hide();
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDAnswerYesObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDAnswerYesObjects2[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.Boss_32FightCode.GDBackObjects2);
gdjs.copyArray(runtimeScene.getObjects("Home"), gdjs.Boss_32FightCode.GDHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("Panel"), gdjs.Boss_32FightCode.GDPanelObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelHome"), gdjs.Boss_32FightCode.GDPanelHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelPlay"), gdjs.Boss_32FightCode.GDPanelPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelResart"), gdjs.Boss_32FightCode.GDPanelResartObjects2);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.Boss_32FightCode.GDPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);
gdjs.copyArray(runtimeScene.getObjects("Restart"), gdjs.Boss_32FightCode.GDRestartObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundON"), gdjs.Boss_32FightCode.GDSoundONObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundOff"), gdjs.Boss_32FightCode.GDSoundOffObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPanelPlayObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDHomeObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDHomeObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDHomeObjects2[k] = gdjs.Boss_32FightCode.GDHomeObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDHomeObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDBackObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDBackObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDBackObjects2[k] = gdjs.Boss_32FightCode.GDBackObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDBackObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelObjects2[k] = gdjs.Boss_32FightCode.GDPanelObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayObjects2[k] = gdjs.Boss_32FightCode.GDPlayObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDSoundONObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDSoundONObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDSoundONObjects2[k] = gdjs.Boss_32FightCode.GDSoundONObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDSoundONObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDSoundOffObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDSoundOffObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDSoundOffObjects2[k] = gdjs.Boss_32FightCode.GDSoundOffObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDSoundOffObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelHomeObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelHomeObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelHomeObjects2[k] = gdjs.Boss_32FightCode.GDPanelHomeObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelHomeObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelResartObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelResartObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelResartObjects2[k] = gdjs.Boss_32FightCode.GDPanelResartObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelResartObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelPlayObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelPlayObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelPlayObjects2[k] = gdjs.Boss_32FightCode.GDPanelPlayObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelPlayObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDRestartObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDRestartObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDRestartObjects2[k] = gdjs.Boss_32FightCode.GDRestartObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDRestartObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getVariableNumber(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getVariables().getFromIndex(0)) <= 0 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(29873876);
}
}
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Boss Fight", false);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.Boss_32FightCode.GDBackObjects2);
gdjs.copyArray(runtimeScene.getObjects("Home"), gdjs.Boss_32FightCode.GDHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("Panel"), gdjs.Boss_32FightCode.GDPanelObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelHome"), gdjs.Boss_32FightCode.GDPanelHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelPlay"), gdjs.Boss_32FightCode.GDPanelPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelResart"), gdjs.Boss_32FightCode.GDPanelResartObjects2);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.Boss_32FightCode.GDPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("Restart"), gdjs.Boss_32FightCode.GDRestartObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundON"), gdjs.Boss_32FightCode.GDSoundONObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundOff"), gdjs.Boss_32FightCode.GDSoundOffObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPanelResartObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDHomeObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDHomeObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDHomeObjects2[k] = gdjs.Boss_32FightCode.GDHomeObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDHomeObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDBackObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDBackObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDBackObjects2[k] = gdjs.Boss_32FightCode.GDBackObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDBackObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelObjects2[k] = gdjs.Boss_32FightCode.GDPanelObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayObjects2[k] = gdjs.Boss_32FightCode.GDPlayObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDSoundONObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDSoundONObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDSoundONObjects2[k] = gdjs.Boss_32FightCode.GDSoundONObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDSoundONObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDSoundOffObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDSoundOffObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDSoundOffObjects2[k] = gdjs.Boss_32FightCode.GDSoundOffObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDSoundOffObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelHomeObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelHomeObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelHomeObjects2[k] = gdjs.Boss_32FightCode.GDPanelHomeObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelHomeObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelResartObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelResartObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelResartObjects2[k] = gdjs.Boss_32FightCode.GDPanelResartObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelResartObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelPlayObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelPlayObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelPlayObjects2[k] = gdjs.Boss_32FightCode.GDPanelPlayObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelPlayObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDRestartObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDRestartObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDRestartObjects2[k] = gdjs.Boss_32FightCode.GDRestartObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDRestartObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(29793124);
}
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Boss Fight", false);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pause"), gdjs.Boss_32FightCode.GDPauseObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPauseObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(29792388);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.Boss_32FightCode.GDBackObjects2);
gdjs.copyArray(runtimeScene.getObjects("Home"), gdjs.Boss_32FightCode.GDHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("Panel"), gdjs.Boss_32FightCode.GDPanelObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelHome"), gdjs.Boss_32FightCode.GDPanelHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelPlay"), gdjs.Boss_32FightCode.GDPanelPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelResart"), gdjs.Boss_32FightCode.GDPanelResartObjects2);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.Boss_32FightCode.GDPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("Restart"), gdjs.Boss_32FightCode.GDRestartObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundON"), gdjs.Boss_32FightCode.GDSoundONObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundOff"), gdjs.Boss_32FightCode.GDSoundOffObjects2);
{gdjs.evtTools.runtimeScene.setTimeScale(runtimeScene, 0);
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDHomeObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDHomeObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDBackObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDBackObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDSoundONObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDSoundONObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDSoundOffObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDSoundOffObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelHomeObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelHomeObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelResartObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelResartObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelPlayObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelPlayObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDRestartObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDRestartObjects2[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.Boss_32FightCode.GDBackObjects2);
gdjs.copyArray(runtimeScene.getObjects("Home"), gdjs.Boss_32FightCode.GDHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("Panel"), gdjs.Boss_32FightCode.GDPanelObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelHome"), gdjs.Boss_32FightCode.GDPanelHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelPlay"), gdjs.Boss_32FightCode.GDPanelPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelResart"), gdjs.Boss_32FightCode.GDPanelResartObjects2);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.Boss_32FightCode.GDPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("Restart"), gdjs.Boss_32FightCode.GDRestartObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundON"), gdjs.Boss_32FightCode.GDSoundONObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundOff"), gdjs.Boss_32FightCode.GDSoundOffObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPanelHomeObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDHomeObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDHomeObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDHomeObjects2[k] = gdjs.Boss_32FightCode.GDHomeObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDHomeObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDBackObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDBackObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDBackObjects2[k] = gdjs.Boss_32FightCode.GDBackObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDBackObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelObjects2[k] = gdjs.Boss_32FightCode.GDPanelObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayObjects2[k] = gdjs.Boss_32FightCode.GDPlayObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDSoundONObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDSoundONObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDSoundONObjects2[k] = gdjs.Boss_32FightCode.GDSoundONObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDSoundONObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDSoundOffObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDSoundOffObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDSoundOffObjects2[k] = gdjs.Boss_32FightCode.GDSoundOffObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDSoundOffObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelHomeObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelHomeObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelHomeObjects2[k] = gdjs.Boss_32FightCode.GDPanelHomeObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelHomeObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelResartObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelResartObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelResartObjects2[k] = gdjs.Boss_32FightCode.GDPanelResartObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelResartObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelPlayObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelPlayObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelPlayObjects2[k] = gdjs.Boss_32FightCode.GDPanelPlayObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelPlayObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDRestartObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDRestartObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDRestartObjects2[k] = gdjs.Boss_32FightCode.GDRestartObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDRestartObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(29869036);
}
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("AnswerYes"), gdjs.Boss_32FightCode.GDAnswerYesObjects2);
gdjs.copyArray(runtimeScene.getObjects("AreYouSure"), gdjs.Boss_32FightCode.GDAreYouSureObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelAreYouSure"), gdjs.Boss_32FightCode.GDPanelAreYouSureObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelYes"), gdjs.Boss_32FightCode.GDPanelYesObjects2);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelYesObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelYesObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDPanelAreYouSureObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPanelAreYouSureObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDAreYouSureObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDAreYouSureObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.Boss_32FightCode.GDAnswerYesObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDAnswerYesObjects2[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("AnswerYes"), gdjs.Boss_32FightCode.GDAnswerYesObjects2);
gdjs.copyArray(runtimeScene.getObjects("AreYouSure"), gdjs.Boss_32FightCode.GDAreYouSureObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelAreYouSure"), gdjs.Boss_32FightCode.GDPanelAreYouSureObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelYes"), gdjs.Boss_32FightCode.GDPanelYesObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPanelYesObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelYesObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelYesObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelYesObjects2[k] = gdjs.Boss_32FightCode.GDPanelYesObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelYesObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelAreYouSureObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelAreYouSureObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelAreYouSureObjects2[k] = gdjs.Boss_32FightCode.GDPanelAreYouSureObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelAreYouSureObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDAreYouSureObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDAreYouSureObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDAreYouSureObjects2[k] = gdjs.Boss_32FightCode.GDAreYouSureObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDAreYouSureObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDAnswerYesObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDAnswerYesObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDAnswerYesObjects2[k] = gdjs.Boss_32FightCode.GDAnswerYesObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDAnswerYesObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(29851460);
}
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "StartScreen", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.Boss_32FightCode.GDBackObjects2);
gdjs.copyArray(runtimeScene.getObjects("Home"), gdjs.Boss_32FightCode.GDHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("Panel"), gdjs.Boss_32FightCode.GDPanelObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelHome"), gdjs.Boss_32FightCode.GDPanelHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelPlay"), gdjs.Boss_32FightCode.GDPanelPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelResart"), gdjs.Boss_32FightCode.GDPanelResartObjects2);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.Boss_32FightCode.GDPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("Restart"), gdjs.Boss_32FightCode.GDRestartObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundON"), gdjs.Boss_32FightCode.GDSoundONObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundOff"), gdjs.Boss_32FightCode.GDSoundOffObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDSoundOffObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDHomeObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDHomeObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDHomeObjects2[k] = gdjs.Boss_32FightCode.GDHomeObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDHomeObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDBackObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDBackObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDBackObjects2[k] = gdjs.Boss_32FightCode.GDBackObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDBackObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelObjects2[k] = gdjs.Boss_32FightCode.GDPanelObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayObjects2[k] = gdjs.Boss_32FightCode.GDPlayObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDSoundONObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDSoundONObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDSoundONObjects2[k] = gdjs.Boss_32FightCode.GDSoundONObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDSoundONObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDSoundOffObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDSoundOffObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDSoundOffObjects2[k] = gdjs.Boss_32FightCode.GDSoundOffObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDSoundOffObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelHomeObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelHomeObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelHomeObjects2[k] = gdjs.Boss_32FightCode.GDPanelHomeObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelHomeObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelResartObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelResartObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelResartObjects2[k] = gdjs.Boss_32FightCode.GDPanelResartObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelResartObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelPlayObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelPlayObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelPlayObjects2[k] = gdjs.Boss_32FightCode.GDPanelPlayObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelPlayObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDRestartObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDRestartObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDRestartObjects2[k] = gdjs.Boss_32FightCode.GDRestartObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDRestartObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(29881252);
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).setBoolean(false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.Boss_32FightCode.GDBackObjects2);
gdjs.copyArray(runtimeScene.getObjects("Home"), gdjs.Boss_32FightCode.GDHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("Panel"), gdjs.Boss_32FightCode.GDPanelObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelHome"), gdjs.Boss_32FightCode.GDPanelHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelPlay"), gdjs.Boss_32FightCode.GDPanelPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelResart"), gdjs.Boss_32FightCode.GDPanelResartObjects2);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.Boss_32FightCode.GDPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("Restart"), gdjs.Boss_32FightCode.GDRestartObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundON"), gdjs.Boss_32FightCode.GDSoundONObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundOff"), gdjs.Boss_32FightCode.GDSoundOffObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDSoundONObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDHomeObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDHomeObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDHomeObjects2[k] = gdjs.Boss_32FightCode.GDHomeObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDHomeObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDBackObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDBackObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDBackObjects2[k] = gdjs.Boss_32FightCode.GDBackObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDBackObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelObjects2[k] = gdjs.Boss_32FightCode.GDPanelObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayObjects2[k] = gdjs.Boss_32FightCode.GDPlayObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDSoundONObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDSoundONObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDSoundONObjects2[k] = gdjs.Boss_32FightCode.GDSoundONObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDSoundONObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDSoundOffObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDSoundOffObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDSoundOffObjects2[k] = gdjs.Boss_32FightCode.GDSoundOffObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDSoundOffObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelHomeObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelHomeObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelHomeObjects2[k] = gdjs.Boss_32FightCode.GDPanelHomeObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelHomeObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelResartObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelResartObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelResartObjects2[k] = gdjs.Boss_32FightCode.GDPanelResartObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelResartObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelPlayObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelPlayObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelPlayObjects2[k] = gdjs.Boss_32FightCode.GDPanelPlayObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelPlayObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDRestartObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDRestartObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDRestartObjects2[k] = gdjs.Boss_32FightCode.GDRestartObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDRestartObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(29882444);
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).setBoolean(true);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.setGlobalVolume(runtimeScene, 0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.setGlobalVolume(runtimeScene, 100);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("PlayerStats"), gdjs.Boss_32FightCode.GDPlayerStatsObjects2);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayerStatsObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayerStatsObjects2[i].setBBText("Stars: [color=#FFFF00]" + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(5))) + "[/color]" + "/6" + " | Enemies Defeated: [color=#FF0000]" + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(6))) + "[/color]");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(29877788);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelCompleted"), gdjs.Boss_32FightCode.GDLevelCompletedObjects2);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDLevelCompletedObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDLevelCompletedObjects2[i].hide(false);
}
}
{gdjs.evtTools.runtimeScene.pauseTimer(runtimeScene, "Time");
}
{runtimeScene.getGame().getVariables().getFromIndex(4).add(gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSeconds(runtimeScene, "Time"));
}

{ //Subevents
gdjs.Boss_32FightCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Time"), gdjs.Boss_32FightCode.GDTimeObjects2);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDTimeObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDTimeObjects2[i].setBBText("Time: " + gdjs.evtsExt__TimeFormatter__SecondsToHHMMSS.func(runtimeScene, gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSeconds(runtimeScene, "Time"), null) + "Min");
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Enemies_Defeated"), gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects2);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects2[i].setBBText("Enemies Defeated: [b][color=#FF0000]" + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(6))) + "[/color]");
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Attemps"), gdjs.Boss_32FightCode.GDAttempsObjects2);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDAttempsObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDAttempsObjects2[i].setBBText("Attempts: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(3))));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Damage_Taken"), gdjs.Boss_32FightCode.GDDamage_9595TakenObjects2);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDDamage_9595TakenObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDDamage_9595TakenObjects2[i].setBBText("Damage Taken: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(14))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Attemps"), gdjs.Boss_32FightCode.GDAttempsObjects2);
gdjs.copyArray(runtimeScene.getObjects("Damage_Taken"), gdjs.Boss_32FightCode.GDDamage_9595TakenObjects2);
gdjs.copyArray(runtimeScene.getObjects("Enemies_Defeated"), gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects2);
gdjs.copyArray(runtimeScene.getObjects("Header2"), gdjs.Boss_32FightCode.GDHeader2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Home2"), gdjs.Boss_32FightCode.GDHome2Objects2);
gdjs.copyArray(runtimeScene.getObjects("PanelDamageTaken"), gdjs.Boss_32FightCode.GDPanelDamageTakenObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelEnemiesDefeated"), gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelNextLevel"), gdjs.Boss_32FightCode.GDPanelNextLevelObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelResults"), gdjs.Boss_32FightCode.GDPanelResultsObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelTime"), gdjs.Boss_32FightCode.GDPanelTimeObjects2);
gdjs.copyArray(runtimeScene.getObjects("Play2"), gdjs.Boss_32FightCode.GDPlay2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Results"), gdjs.Boss_32FightCode.GDResultsObjects2);
gdjs.copyArray(runtimeScene.getObjects("Time"), gdjs.Boss_32FightCode.GDTimeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPanelNextLevelObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects2[k] = gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDResultsObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDResultsObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDResultsObjects2[k] = gdjs.Boss_32FightCode.GDResultsObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDResultsObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDTimeObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDTimeObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDTimeObjects2[k] = gdjs.Boss_32FightCode.GDTimeObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDTimeObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDAttempsObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDAttempsObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDAttempsObjects2[k] = gdjs.Boss_32FightCode.GDAttempsObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDAttempsObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDDamage_9595TakenObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDDamage_9595TakenObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDDamage_9595TakenObjects2[k] = gdjs.Boss_32FightCode.GDDamage_9595TakenObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDDamage_9595TakenObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelTimeObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelTimeObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelTimeObjects2[k] = gdjs.Boss_32FightCode.GDPanelTimeObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelTimeObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelResultsObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelResultsObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelResultsObjects2[k] = gdjs.Boss_32FightCode.GDPanelResultsObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelResultsObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects2[k] = gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelDamageTakenObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelDamageTakenObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelDamageTakenObjects2[k] = gdjs.Boss_32FightCode.GDPanelDamageTakenObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelDamageTakenObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDHeader2Objects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDHeader2Objects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDHeader2Objects2[k] = gdjs.Boss_32FightCode.GDHeader2Objects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDHeader2Objects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPanelNextLevelObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPanelNextLevelObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPanelNextLevelObjects2[k] = gdjs.Boss_32FightCode.GDPanelNextLevelObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPanelNextLevelObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlay2Objects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlay2Objects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlay2Objects2[k] = gdjs.Boss_32FightCode.GDPlay2Objects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlay2Objects2.length = k;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDHome2Objects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDHome2Objects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDHome2Objects2[k] = gdjs.Boss_32FightCode.GDHome2Objects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDHome2Objects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(29885004);
}
}
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Transition"), gdjs.Boss_32FightCode.GDTransitionObjects2);
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(1);
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDTransitionObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDTransitionObjects2[i].getBehavior("FlashTransitionPainter").PaintEffect("C8C8C8", 1, "Flash", "Forward", 225, null);
}
}

{ //Subevents
gdjs.Boss_32FightCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Arrow2"), gdjs.Boss_32FightCode.GDArrow2Objects2);
gdjs.copyArray(runtimeScene.getObjects("StarWayPoint1"), gdjs.Boss_32FightCode.GDStarWayPoint1Objects2);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDArrow2Objects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDArrow2Objects2[i].setAngle(gdjs.evtTools.common.angleBetweenPositions((gdjs.Boss_32FightCode.GDArrow2Objects2[i].getPointX("")), (gdjs.Boss_32FightCode.GDArrow2Objects2[i].getPointY("")), (( gdjs.Boss_32FightCode.GDStarWayPoint1Objects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDStarWayPoint1Objects2[0].getCenterXInScene()) - gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0) + gdjs.evtTools.camera.getCameraWidth(runtimeScene, "", 0) / 2, (( gdjs.Boss_32FightCode.GDStarWayPoint1Objects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDStarWayPoint1Objects2[0].getCenterYInScene()) - gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0) + gdjs.evtTools.camera.getCameraHeight(runtimeScene, "", 0) / 2));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Arrow2"), gdjs.Boss_32FightCode.GDArrow2Objects2);
gdjs.copyArray(runtimeScene.getObjects("StarWayPoint2"), gdjs.Boss_32FightCode.GDStarWayPoint2Objects2);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDArrow2Objects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDArrow2Objects2[i].setAngle(gdjs.evtTools.common.angleBetweenPositions((gdjs.Boss_32FightCode.GDArrow2Objects2[i].getPointX("")), (gdjs.Boss_32FightCode.GDArrow2Objects2[i].getPointY("")), (( gdjs.Boss_32FightCode.GDStarWayPoint2Objects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDStarWayPoint2Objects2[0].getCenterXInScene()) - gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0) + gdjs.evtTools.camera.getCameraWidth(runtimeScene, "", 0) / 2, (( gdjs.Boss_32FightCode.GDStarWayPoint2Objects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDStarWayPoint2Objects2[0].getCenterYInScene()) - gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0) + gdjs.evtTools.camera.getCameraHeight(runtimeScene, "", 0) / 2));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() == 2);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Arrow2"), gdjs.Boss_32FightCode.GDArrow2Objects2);
gdjs.copyArray(runtimeScene.getObjects("StarWayPoint3"), gdjs.Boss_32FightCode.GDStarWayPoint3Objects2);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDArrow2Objects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDArrow2Objects2[i].setAngle(gdjs.evtTools.common.angleBetweenPositions((gdjs.Boss_32FightCode.GDArrow2Objects2[i].getPointX("")), (gdjs.Boss_32FightCode.GDArrow2Objects2[i].getPointY("")), (( gdjs.Boss_32FightCode.GDStarWayPoint3Objects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDStarWayPoint3Objects2[0].getCenterXInScene()) - gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0) + gdjs.evtTools.camera.getCameraWidth(runtimeScene, "", 0) / 2, (( gdjs.Boss_32FightCode.GDStarWayPoint3Objects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDStarWayPoint3Objects2[0].getCenterYInScene()) - gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0) + gdjs.evtTools.camera.getCameraHeight(runtimeScene, "", 0) / 2));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(11).getAsBoolean();
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Arrow2"), gdjs.Boss_32FightCode.GDArrow2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Generator"), gdjs.Boss_32FightCode.GDGeneratorObjects2);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDArrow2Objects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDArrow2Objects2[i].setAngle(gdjs.evtTools.common.angleBetweenPositions((gdjs.Boss_32FightCode.GDArrow2Objects2[i].getPointX("")), (gdjs.Boss_32FightCode.GDArrow2Objects2[i].getPointY("")), (( gdjs.Boss_32FightCode.GDGeneratorObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDGeneratorObjects2[0].getCenterXInScene()) - gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0) + gdjs.evtTools.camera.getCameraWidth(runtimeScene, "", 0) / 2, (( gdjs.Boss_32FightCode.GDGeneratorObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDGeneratorObjects2[0].getCenterYInScene()) - gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0) + gdjs.evtTools.camera.getCameraHeight(runtimeScene, "", 0) / 2));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(11).getAsBoolean();
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Arrow2"), gdjs.Boss_32FightCode.GDArrow2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Generator"), gdjs.Boss_32FightCode.GDGeneratorObjects2);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDArrow2Objects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDArrow2Objects2[i].setAngle(gdjs.evtTools.common.angleBetweenPositions((gdjs.Boss_32FightCode.GDArrow2Objects2[i].getPointX("")), (gdjs.Boss_32FightCode.GDArrow2Objects2[i].getPointY("")), (( gdjs.Boss_32FightCode.GDGeneratorObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDGeneratorObjects2[0].getCenterXInScene()) - gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0) + gdjs.evtTools.camera.getCameraWidth(runtimeScene, "", 0) / 2, (( gdjs.Boss_32FightCode.GDGeneratorObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDGeneratorObjects2[0].getCenterYInScene()) - gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0) + gdjs.evtTools.camera.getCameraHeight(runtimeScene, "", 0) / 2));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(11).getAsBoolean();
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Arrow2"), gdjs.Boss_32FightCode.GDArrow2Objects2);
gdjs.copyArray(runtimeScene.getObjects("CommandCenter"), gdjs.Boss_32FightCode.GDCommandCenterObjects2);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDArrow2Objects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDArrow2Objects2[i].setAngle(gdjs.evtTools.common.angleBetweenPositions((gdjs.Boss_32FightCode.GDArrow2Objects2[i].getPointX("")), (gdjs.Boss_32FightCode.GDArrow2Objects2[i].getPointY("")), (( gdjs.Boss_32FightCode.GDCommandCenterObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDCommandCenterObjects2[0].getCenterXInScene()) - gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0) + gdjs.evtTools.camera.getCameraWidth(runtimeScene, "", 0) / 2, (( gdjs.Boss_32FightCode.GDCommandCenterObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDCommandCenterObjects2[0].getCenterYInScene()) - gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0) + gdjs.evtTools.camera.getCameraHeight(runtimeScene, "", 0) / 2));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() >= 3);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Arrow2"), gdjs.Boss_32FightCode.GDArrow2Objects1);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDArrow2Objects1.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDArrow2Objects1[i].hide(false);
}
}
}

}


};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDStarSpawnPointObjects2Objects = Hashtable.newFrom({"StarSpawnPoint": gdjs.Boss_32FightCode.GDStarSpawnPointObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDExplosion3Objects2Objects = Hashtable.newFrom({"Explosion3": gdjs.Boss_32FightCode.GDExplosion3Objects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDStarObjects2Objects = Hashtable.newFrom({"Star": gdjs.Boss_32FightCode.GDStarObjects2});
gdjs.Boss_32FightCode.asyncCallback29899196 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Boss_32FightCode.localVariables);
gdjs.Boss_32FightCode.localVariables.length = 0;
}
gdjs.Boss_32FightCode.idToCallbackMap.set(29899196, gdjs.Boss_32FightCode.asyncCallback29899196);
gdjs.Boss_32FightCode.eventsList3 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Boss_32FightCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Boss_32FightCode.asyncCallback29899196(runtimeScene, asyncObjectsList)), 29899196, asyncObjectsList);
}
}

}


};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDStarSpawnPointObjects2Objects = Hashtable.newFrom({"StarSpawnPoint": gdjs.Boss_32FightCode.GDStarSpawnPointObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDStarObjects2Objects = Hashtable.newFrom({"Star": gdjs.Boss_32FightCode.GDStarObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDExplosion3Objects2Objects = Hashtable.newFrom({"Explosion3": gdjs.Boss_32FightCode.GDExplosion3Objects2});
gdjs.Boss_32FightCode.asyncCallback29888588 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Boss_32FightCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Explosion3"), gdjs.Boss_32FightCode.GDExplosion3Objects3);

{for(var i = 0, len = gdjs.Boss_32FightCode.GDExplosion3Objects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDExplosion3Objects3[i].deleteFromScene(runtimeScene);
}
}
gdjs.Boss_32FightCode.localVariables.length = 0;
}
gdjs.Boss_32FightCode.idToCallbackMap.set(29888588, gdjs.Boss_32FightCode.asyncCallback29888588);
gdjs.Boss_32FightCode.eventsList4 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Boss_32FightCode.localVariables);
for (const obj of gdjs.Boss_32FightCode.GDExplosion3Objects2) asyncObjectsList.addObject("Explosion3", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Boss_32FightCode.asyncCallback29888588(runtimeScene, asyncObjectsList)), 29888588, asyncObjectsList);
}
}

}


};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDBulletObjects2Objects = Hashtable.newFrom({"Bullet": gdjs.Boss_32FightCode.GDBulletObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDGeneratorObjects2Objects = Hashtable.newFrom({"Generator": gdjs.Boss_32FightCode.GDGeneratorObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDShellObjects2Objects = Hashtable.newFrom({"Shell": gdjs.Boss_32FightCode.GDShellObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDGeneratorObjects2Objects = Hashtable.newFrom({"Generator": gdjs.Boss_32FightCode.GDGeneratorObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDExplosionObjects2Objects = Hashtable.newFrom({"Explosion": gdjs.Boss_32FightCode.GDExplosionObjects2});
gdjs.Boss_32FightCode.asyncCallback29900388 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Boss_32FightCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Explosion"), gdjs.Boss_32FightCode.GDExplosionObjects3);

{for(var i = 0, len = gdjs.Boss_32FightCode.GDExplosionObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDExplosionObjects3[i].deleteFromScene(runtimeScene);
}
}
gdjs.Boss_32FightCode.localVariables.length = 0;
}
gdjs.Boss_32FightCode.idToCallbackMap.set(29900388, gdjs.Boss_32FightCode.asyncCallback29900388);
gdjs.Boss_32FightCode.eventsList5 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Boss_32FightCode.localVariables);
for (const obj of gdjs.Boss_32FightCode.GDExplosionObjects2) asyncObjectsList.addObject("Explosion", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Boss_32FightCode.asyncCallback29900388(runtimeScene, asyncObjectsList)), 29900388, asyncObjectsList);
}
}

}


};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDBulletObjects2Objects = Hashtable.newFrom({"Bullet": gdjs.Boss_32FightCode.GDBulletObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDCommandCenterObjects2Objects = Hashtable.newFrom({"CommandCenter": gdjs.Boss_32FightCode.GDCommandCenterObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDShellObjects2Objects = Hashtable.newFrom({"Shell": gdjs.Boss_32FightCode.GDShellObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDCommandCenterObjects2Objects = Hashtable.newFrom({"CommandCenter": gdjs.Boss_32FightCode.GDCommandCenterObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDExplosionObjects2Objects = Hashtable.newFrom({"Explosion": gdjs.Boss_32FightCode.GDExplosionObjects2});
gdjs.Boss_32FightCode.asyncCallback29892204 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Boss_32FightCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Explosion"), gdjs.Boss_32FightCode.GDExplosionObjects3);

{for(var i = 0, len = gdjs.Boss_32FightCode.GDExplosionObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDExplosionObjects3[i].deleteFromScene(runtimeScene);
}
}
gdjs.Boss_32FightCode.localVariables.length = 0;
}
gdjs.Boss_32FightCode.idToCallbackMap.set(29892204, gdjs.Boss_32FightCode.asyncCallback29892204);
gdjs.Boss_32FightCode.eventsList6 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Boss_32FightCode.localVariables);
for (const obj of gdjs.Boss_32FightCode.GDExplosionObjects2) asyncObjectsList.addObject("Explosion", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Boss_32FightCode.asyncCallback29892204(runtimeScene, asyncObjectsList)), 29892204, asyncObjectsList);
}
}

}


};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayerBoundaryObjects2Objects = Hashtable.newFrom({"PlayerBoundary": gdjs.Boss_32FightCode.GDPlayerBoundaryObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDBossFightBoundaryObjects1Objects = Hashtable.newFrom({"BossFightBoundary": gdjs.Boss_32FightCode.GDBossFightBoundaryObjects1});
gdjs.Boss_32FightCode.eventsList7 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Generator"), gdjs.Boss_32FightCode.GDGeneratorObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDGeneratorObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDGeneratorObjects2[i].getVariableNumber(gdjs.Boss_32FightCode.GDGeneratorObjects2[i].getVariables().getFromIndex(0)) <= 0 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDGeneratorObjects2[k] = gdjs.Boss_32FightCode.GDGeneratorObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDGeneratorObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(29895100);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDGeneratorObjects2 */
gdjs.copyArray(runtimeScene.getObjects("StarSpawnPoint"), gdjs.Boss_32FightCode.GDStarSpawnPointObjects2);
gdjs.Boss_32FightCode.GDExplosion3Objects2.length = 0;

gdjs.Boss_32FightCode.GDStarObjects2.length = 0;

{gdjs.evtTools.object.pickNearestObject(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDStarSpawnPointObjects2Objects, (( gdjs.Boss_32FightCode.GDGeneratorObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDGeneratorObjects2[0].getPointX("")), (( gdjs.Boss_32FightCode.GDGeneratorObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDGeneratorObjects2[0].getPointY("")));
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDExplosion3Objects2Objects, (( gdjs.Boss_32FightCode.GDGeneratorObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDGeneratorObjects2[0].getPointX("")), (( gdjs.Boss_32FightCode.GDGeneratorObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDGeneratorObjects2[0].getPointY("")), "");
}
{gdjs.evtsExt__CameraShake__SetDefaultShakingFrequency.func(runtimeScene, 30, null);
}
{gdjs.evtsExt__CameraShake__SetDefaultRotationAmplitude.func(runtimeScene, 5, null);
}
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 3, 0.1, 1, null);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDStarObjects2Objects, (( gdjs.Boss_32FightCode.GDStarSpawnPointObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDStarSpawnPointObjects2[0].getPointX("")), (( gdjs.Boss_32FightCode.GDStarSpawnPointObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDStarSpawnPointObjects2[0].getPointY("")), "");
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDStarObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDStarObjects2[i].getBehavior("Scale").setScale(2.5);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDGeneratorObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDGeneratorObjects2[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(11).setBoolean(true);
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDExplosion3Objects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDExplosion3Objects2[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Boss_32FightCode.eventsList3(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("CommandCenter"), gdjs.Boss_32FightCode.GDCommandCenterObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDCommandCenterObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDCommandCenterObjects2[i].getVariableNumber(gdjs.Boss_32FightCode.GDCommandCenterObjects2[i].getVariables().getFromIndex(0)) <= 0 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDCommandCenterObjects2[k] = gdjs.Boss_32FightCode.GDCommandCenterObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDCommandCenterObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(29899860);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDCommandCenterObjects2 */
gdjs.copyArray(runtimeScene.getObjects("StarSpawnPoint"), gdjs.Boss_32FightCode.GDStarSpawnPointObjects2);
gdjs.Boss_32FightCode.GDExplosion3Objects2.length = 0;

gdjs.Boss_32FightCode.GDStarObjects2.length = 0;

{gdjs.evtTools.object.pickNearestObject(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDStarSpawnPointObjects2Objects, (( gdjs.Boss_32FightCode.GDCommandCenterObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDCommandCenterObjects2[0].getPointX("")), (( gdjs.Boss_32FightCode.GDCommandCenterObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDCommandCenterObjects2[0].getPointY("")));
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDStarObjects2Objects, (( gdjs.Boss_32FightCode.GDStarSpawnPointObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDStarSpawnPointObjects2[0].getPointX("")), (( gdjs.Boss_32FightCode.GDStarSpawnPointObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDStarSpawnPointObjects2[0].getPointY("")), "");
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDStarObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDStarObjects2[i].getBehavior("Scale").setScale(2.5);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDExplosion3Objects2Objects, (( gdjs.Boss_32FightCode.GDCommandCenterObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDCommandCenterObjects2[0].getPointX("")), (( gdjs.Boss_32FightCode.GDCommandCenterObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDCommandCenterObjects2[0].getPointY("")), "");
}
{gdjs.evtsExt__CameraShake__SetDefaultShakingFrequency.func(runtimeScene, 30, null);
}
{gdjs.evtsExt__CameraShake__SetDefaultRotationAmplitude.func(runtimeScene, 5, null);
}
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 3, 0.1, 1, null);
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDCommandCenterObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDCommandCenterObjects2[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setBoolean(true);
}

{ //Subevents
gdjs.Boss_32FightCode.eventsList4(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bullet"), gdjs.Boss_32FightCode.GDBulletObjects2);
gdjs.copyArray(runtimeScene.getObjects("Generator"), gdjs.Boss_32FightCode.GDGeneratorObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDBulletObjects2Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDGeneratorObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDBulletObjects2 */
/* Reuse gdjs.Boss_32FightCode.GDGeneratorObjects2 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDGeneratorObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDGeneratorObjects2[i].returnVariable(gdjs.Boss_32FightCode.GDGeneratorObjects2[i].getVariables().getFromIndex(0)).sub(3);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDBulletObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDBulletObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Generator"), gdjs.Boss_32FightCode.GDGeneratorObjects2);
gdjs.copyArray(runtimeScene.getObjects("Shell"), gdjs.Boss_32FightCode.GDShellObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDShellObjects2Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDGeneratorObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDGeneratorObjects2 */
/* Reuse gdjs.Boss_32FightCode.GDShellObjects2 */
gdjs.Boss_32FightCode.GDExplosionObjects2.length = 0;

{for(var i = 0, len = gdjs.Boss_32FightCode.GDGeneratorObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDGeneratorObjects2[i].returnVariable(gdjs.Boss_32FightCode.GDGeneratorObjects2[i].getVariables().getFromIndex(0)).sub(15);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDExplosionObjects2Objects, (( gdjs.Boss_32FightCode.GDShellObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDShellObjects2[0].getPointX("")), (( gdjs.Boss_32FightCode.GDShellObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDShellObjects2[0].getPointY("")), "");
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDShellObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDShellObjects2[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Boss_32FightCode.eventsList5(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bullet"), gdjs.Boss_32FightCode.GDBulletObjects2);
gdjs.copyArray(runtimeScene.getObjects("CommandCenter"), gdjs.Boss_32FightCode.GDCommandCenterObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDBulletObjects2Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDCommandCenterObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDBulletObjects2 */
/* Reuse gdjs.Boss_32FightCode.GDCommandCenterObjects2 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDCommandCenterObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDCommandCenterObjects2[i].returnVariable(gdjs.Boss_32FightCode.GDCommandCenterObjects2[i].getVariables().getFromIndex(0)).sub(3);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDBulletObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDBulletObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("CommandCenter"), gdjs.Boss_32FightCode.GDCommandCenterObjects2);
gdjs.copyArray(runtimeScene.getObjects("Shell"), gdjs.Boss_32FightCode.GDShellObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDShellObjects2Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDCommandCenterObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDCommandCenterObjects2 */
/* Reuse gdjs.Boss_32FightCode.GDShellObjects2 */
gdjs.Boss_32FightCode.GDExplosionObjects2.length = 0;

{for(var i = 0, len = gdjs.Boss_32FightCode.GDCommandCenterObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDCommandCenterObjects2[i].returnVariable(gdjs.Boss_32FightCode.GDCommandCenterObjects2[i].getVariables().getFromIndex(0)).sub(15);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDExplosionObjects2Objects, (( gdjs.Boss_32FightCode.GDShellObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDShellObjects2[0].getPointX("")), (( gdjs.Boss_32FightCode.GDShellObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDShellObjects2[0].getPointY("")), "");
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDShellObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDShellObjects2[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Boss_32FightCode.eventsList6(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("PlayerBoundary"), gdjs.Boss_32FightCode.GDPlayerBoundaryObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].separateFromObjectsList(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayerBoundaryObjects2Objects, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(10).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BossFightBoundary"), gdjs.Boss_32FightCode.GDBossFightBoundaryObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1[i].separateFromObjectsList(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDBossFightBoundaryObjects1Objects, false);
}
}
}

}


};gdjs.Boss_32FightCode.eventsList8 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("EnemyHealthBar"), gdjs.Boss_32FightCode.GDEnemyHealthBarObjects1);
gdjs.copyArray(runtimeScene.getObjects("EnemySpawnCheckPoint"), gdjs.Boss_32FightCode.GDEnemySpawnCheckPointObjects1);
gdjs.copyArray(runtimeScene.getObjects("Enemy_spawner"), gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Explosion3"), gdjs.Boss_32FightCode.GDExplosion3Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Enemy_tank_spawner");
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects1.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects1[i].hide();
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "DirectionLock");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "PathUpdate");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "EnemyShellFiring");
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDExplosion3Objects1.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDExplosion3Objects1[i].getBehavior("Scale").setScale(2.5);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1[i].resetTimer("ShellFireRate");
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemyHealthBarObjects1.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemyHealthBarObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemySpawnCheckPointObjects1.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemySpawnCheckPointObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDExplosion3Objects1.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDExplosion3Objects1[i].getBehavior("Scale").setScale(5);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Enemy_tank_spawnerhard");
}
}

}


};gdjs.Boss_32FightCode.eventsList9 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length !== 0 ? gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[0] : null), true, "Ground Layer", 0);
}
}

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.camera.clampCamera(runtimeScene, -190, -670, 3040, 800, "Ground Layer", 0);
}
}

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtsExt__CopyCameraSettings__CopyCameraSettings.func(runtimeScene, "Ground Layer", 0, "", 0, true, true, true, true, null);
}
}

}


};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDShellObjects2Objects = Hashtable.newFrom({"Shell": gdjs.Boss_32FightCode.GDShellObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDExplosionObjects2Objects = Hashtable.newFrom({"Explosion": gdjs.Boss_32FightCode.GDExplosionObjects2});
gdjs.Boss_32FightCode.asyncCallback29910852 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Boss_32FightCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Explosion"), gdjs.Boss_32FightCode.GDExplosionObjects3);

{for(var i = 0, len = gdjs.Boss_32FightCode.GDExplosionObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDExplosionObjects3[i].deleteFromScene(runtimeScene);
}
}
gdjs.Boss_32FightCode.localVariables.length = 0;
}
gdjs.Boss_32FightCode.idToCallbackMap.set(29910852, gdjs.Boss_32FightCode.asyncCallback29910852);
gdjs.Boss_32FightCode.eventsList10 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Boss_32FightCode.localVariables);
for (const obj of gdjs.Boss_32FightCode.GDExplosionObjects2) asyncObjectsList.addObject("Explosion", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Boss_32FightCode.asyncCallback29910852(runtimeScene, asyncObjectsList)), 29910852, asyncObjectsList);
}
}

}


};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDShellObjects2Objects = Hashtable.newFrom({"Shell": gdjs.Boss_32FightCode.GDShellObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects2Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDExplosionObjects2Objects = Hashtable.newFrom({"Explosion": gdjs.Boss_32FightCode.GDExplosionObjects2});
gdjs.Boss_32FightCode.asyncCallback29913228 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Boss_32FightCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Explosion"), gdjs.Boss_32FightCode.GDExplosionObjects3);

{for(var i = 0, len = gdjs.Boss_32FightCode.GDExplosionObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDExplosionObjects3[i].deleteFromScene(runtimeScene);
}
}
gdjs.Boss_32FightCode.localVariables.length = 0;
}
gdjs.Boss_32FightCode.idToCallbackMap.set(29913228, gdjs.Boss_32FightCode.asyncCallback29913228);
gdjs.Boss_32FightCode.eventsList11 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Boss_32FightCode.localVariables);
for (const obj of gdjs.Boss_32FightCode.GDExplosionObjects2) asyncObjectsList.addObject("Explosion", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Boss_32FightCode.asyncCallback29913228(runtimeScene, asyncObjectsList)), 29913228, asyncObjectsList);
}
}

}


};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDBulletObjects2Objects = Hashtable.newFrom({"Bullet": gdjs.Boss_32FightCode.GDBulletObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects2Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDBulletObjects2Objects = Hashtable.newFrom({"Bullet": gdjs.Boss_32FightCode.GDBulletObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDExplosion3Objects4Objects = Hashtable.newFrom({"Explosion3": gdjs.Boss_32FightCode.GDExplosion3Objects4});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595turretObjects4Objects = Hashtable.newFrom({"Enemy_tank_turret": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemyHealthBarObjects4Objects = Hashtable.newFrom({"EnemyHealthBar": gdjs.Boss_32FightCode.GDEnemyHealthBarObjects4});
gdjs.Boss_32FightCode.asyncCallback29919796 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Boss_32FightCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Explosion3"), gdjs.Boss_32FightCode.GDExplosion3Objects5);

{for(var i = 0, len = gdjs.Boss_32FightCode.GDExplosion3Objects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDExplosion3Objects5[i].deleteFromScene(runtimeScene);
}
}
gdjs.Boss_32FightCode.localVariables.length = 0;
}
gdjs.Boss_32FightCode.idToCallbackMap.set(29919796, gdjs.Boss_32FightCode.asyncCallback29919796);
gdjs.Boss_32FightCode.eventsList12 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Boss_32FightCode.localVariables);
for (const obj of gdjs.Boss_32FightCode.GDExplosion3Objects4) asyncObjectsList.addObject("Explosion3", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Boss_32FightCode.asyncCallback29919796(runtimeScene, asyncObjectsList)), 29919796, asyncObjectsList);
}
}

}


};gdjs.Boss_32FightCode.eventsList13 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariableNumber(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(4)) <= 0 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("EnemyHealthBar"), gdjs.Boss_32FightCode.GDEnemyHealthBarObjects4);
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4 */
gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4);
gdjs.Boss_32FightCode.GDExplosion3Objects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDExplosion3Objects4Objects, (( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getPointX("")), (( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getPointY("")), "");
}
{gdjs.evtsExt__CameraShake__SetDefaultRotationAmplitude.func(runtimeScene, 0.5, null);
}
{gdjs.evtsExt__CameraShake__SetDefaultShakingFrequency.func(runtimeScene, 25, null);
}
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 1, 0.1, 0.2, null);
}
{gdjs.evtTools.sound.playSound(runtimeScene, "JDSherbert - Pixel Explosions SFX Pack - Explosion (Large - 2).mp3", false, 50, 1);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).add(1);
}
{gdjs.evtTools.linkedObjects.pickObjectsLinkedTo(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595turretObjects4Objects, (gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length !== 0 ? gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0] : null), null);
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.linkedObjects.pickObjectsLinkedTo(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemyHealthBarObjects4Objects, (gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length !== 0 ? gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0] : null), null);
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemyHealthBarObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemyHealthBarObjects4[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(6).add(1);
}

{ //Subevents
gdjs.Boss_32FightCode.eventsList12(runtimeScene);} //End of subevents
}

}


};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDExplosion3Objects2Objects = Hashtable.newFrom({"Explosion3": gdjs.Boss_32FightCode.GDExplosion3Objects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDGameOverObjects2Objects = Hashtable.newFrom({"GameOver": gdjs.Boss_32FightCode.GDGameOverObjects2});
gdjs.Boss_32FightCode.asyncCallback29923084 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Boss_32FightCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "StartScreen", false);
}
gdjs.Boss_32FightCode.localVariables.length = 0;
}
gdjs.Boss_32FightCode.idToCallbackMap.set(29923084, gdjs.Boss_32FightCode.asyncCallback29923084);
gdjs.Boss_32FightCode.eventsList14 = function(runtimeScene, asyncObjectsList) {

{


{
const parentAsyncObjectsList = asyncObjectsList;
{
const asyncObjectsList = gdjs.LongLivedObjectsList.from(parentAsyncObjectsList);
asyncObjectsList.backupLocalVariablesContainers(gdjs.Boss_32FightCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Boss_32FightCode.asyncCallback29923084(runtimeScene, asyncObjectsList)), 29923084, asyncObjectsList);
}
}

}


};gdjs.Boss_32FightCode.asyncCallback29921828 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Boss_32FightCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Explosion3"), gdjs.Boss_32FightCode.GDExplosion3Objects3);

gdjs.copyArray(runtimeScene.getObjects("Transition"), gdjs.Boss_32FightCode.GDTransitionObjects3);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDExplosion3Objects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDExplosion3Objects3[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDTransitionObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDTransitionObjects3[i].getBehavior("FlashTransitionPainter").PaintEffect("C8C8C8", 1, "Flash", "Forward", 225, null);
}
}

{ //Subevents
gdjs.Boss_32FightCode.eventsList14(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.Boss_32FightCode.localVariables.length = 0;
}
gdjs.Boss_32FightCode.idToCallbackMap.set(29921828, gdjs.Boss_32FightCode.asyncCallback29921828);
gdjs.Boss_32FightCode.eventsList15 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Boss_32FightCode.localVariables);
for (const obj of gdjs.Boss_32FightCode.GDExplosion3Objects2) asyncObjectsList.addObject("Explosion3", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Boss_32FightCode.asyncCallback29921828(runtimeScene, asyncObjectsList)), 29921828, asyncObjectsList);
}
}

}


};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDShellObjects2Objects = Hashtable.newFrom({"Shell": gdjs.Boss_32FightCode.GDShellObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDTree1Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTree2Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTree1_95959595colour2Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDRock1Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDRock2Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTree2_95959595colour2Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDDestroyed_95959595buldingsObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDGeneratorObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDWooding_95959595buildingObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDWatchtowerObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDBuilding_95959595HilicoperpadObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTentObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDForifications1_95959595circleObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDBuilding1Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDBuilding2Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDBuilding5Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDMedCenterObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDCommandCenterObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTent2Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTent3Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDWooding_95959595building2Objects2Objects = Hashtable.newFrom({"Tree1": gdjs.Boss_32FightCode.GDTree1Objects2, "Tree2": gdjs.Boss_32FightCode.GDTree2Objects2, "Tree1_colour2": gdjs.Boss_32FightCode.GDTree1_9595colour2Objects2, "Rock1": gdjs.Boss_32FightCode.GDRock1Objects2, "Rock2": gdjs.Boss_32FightCode.GDRock2Objects2, "Tree2_colour2": gdjs.Boss_32FightCode.GDTree2_9595colour2Objects2, "Destroyed_buldings": gdjs.Boss_32FightCode.GDDestroyed_9595buldingsObjects2, "Generator": gdjs.Boss_32FightCode.GDGeneratorObjects2, "Wooding_building": gdjs.Boss_32FightCode.GDWooding_9595buildingObjects2, "Watchtower": gdjs.Boss_32FightCode.GDWatchtowerObjects2, "Building_Hilicoperpad": gdjs.Boss_32FightCode.GDBuilding_9595HilicoperpadObjects2, "Tent": gdjs.Boss_32FightCode.GDTentObjects2, "Forifications1_circle": gdjs.Boss_32FightCode.GDForifications1_9595circleObjects2, "Building1": gdjs.Boss_32FightCode.GDBuilding1Objects2, "Building2": gdjs.Boss_32FightCode.GDBuilding2Objects2, "Building5": gdjs.Boss_32FightCode.GDBuilding5Objects2, "MedCenter": gdjs.Boss_32FightCode.GDMedCenterObjects2, "CommandCenter": gdjs.Boss_32FightCode.GDCommandCenterObjects2, "Tent2": gdjs.Boss_32FightCode.GDTent2Objects2, "Tent3": gdjs.Boss_32FightCode.GDTent3Objects2, "Wooding_building2": gdjs.Boss_32FightCode.GDWooding_9595building2Objects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDExplosionObjects2Objects = Hashtable.newFrom({"Explosion": gdjs.Boss_32FightCode.GDExplosionObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDBulletObjects2Objects = Hashtable.newFrom({"Bullet": gdjs.Boss_32FightCode.GDBulletObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDTree1Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTree2Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTree1_95959595colour2Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDRock1Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDRock2Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTree2_95959595colour2Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDDestroyed_95959595buldingsObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDGeneratorObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDWooding_95959595buildingObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDWatchtowerObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDBuilding_95959595HilicoperpadObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTentObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDForifications1_95959595circleObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDBuilding1Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDBuilding2Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDBuilding5Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDMedCenterObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDCommandCenterObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTent2Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTent3Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDWooding_95959595building2Objects2Objects = Hashtable.newFrom({"Tree1": gdjs.Boss_32FightCode.GDTree1Objects2, "Tree2": gdjs.Boss_32FightCode.GDTree2Objects2, "Tree1_colour2": gdjs.Boss_32FightCode.GDTree1_9595colour2Objects2, "Rock1": gdjs.Boss_32FightCode.GDRock1Objects2, "Rock2": gdjs.Boss_32FightCode.GDRock2Objects2, "Tree2_colour2": gdjs.Boss_32FightCode.GDTree2_9595colour2Objects2, "Destroyed_buldings": gdjs.Boss_32FightCode.GDDestroyed_9595buldingsObjects2, "Generator": gdjs.Boss_32FightCode.GDGeneratorObjects2, "Wooding_building": gdjs.Boss_32FightCode.GDWooding_9595buildingObjects2, "Watchtower": gdjs.Boss_32FightCode.GDWatchtowerObjects2, "Building_Hilicoperpad": gdjs.Boss_32FightCode.GDBuilding_9595HilicoperpadObjects2, "Tent": gdjs.Boss_32FightCode.GDTentObjects2, "Forifications1_circle": gdjs.Boss_32FightCode.GDForifications1_9595circleObjects2, "Building1": gdjs.Boss_32FightCode.GDBuilding1Objects2, "Building2": gdjs.Boss_32FightCode.GDBuilding2Objects2, "Building5": gdjs.Boss_32FightCode.GDBuilding5Objects2, "MedCenter": gdjs.Boss_32FightCode.GDMedCenterObjects2, "CommandCenter": gdjs.Boss_32FightCode.GDCommandCenterObjects2, "Tent2": gdjs.Boss_32FightCode.GDTent2Objects2, "Tent3": gdjs.Boss_32FightCode.GDTent3Objects2, "Wooding_building2": gdjs.Boss_32FightCode.GDWooding_9595building2Objects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemyHealthBarObjects3Objects = Hashtable.newFrom({"EnemyHealthBar": gdjs.Boss_32FightCode.GDEnemyHealthBarObjects3});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4});
gdjs.Boss_32FightCode.eventsList16 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects4Objects, 600, true);
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemyHealthBarObjects3, gdjs.Boss_32FightCode.GDEnemyHealthBarObjects4);

{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemyHealthBarObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemyHealthBarObjects4[i].hide();
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects4Objects, 400, false);
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemyHealthBarObjects3, gdjs.Boss_32FightCode.GDEnemyHealthBarObjects4);

{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemyHealthBarObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemyHealthBarObjects4[i].hide(false);
}
}
}

}


};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDStarObjects3Objects = Hashtable.newFrom({"Star": gdjs.Boss_32FightCode.GDStarObjects3});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects3Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3});
gdjs.Boss_32FightCode.eventsList17 = function(runtimeScene) {

};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDHealthUpgradeObjects2Objects = Hashtable.newFrom({"HealthUpgrade": gdjs.Boss_32FightCode.GDHealthUpgradeObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDHealthUpgradeObjects2Objects = Hashtable.newFrom({"HealthUpgrade": gdjs.Boss_32FightCode.GDHealthUpgradeObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDHealthPickUpObjects2Objects = Hashtable.newFrom({"HealthPickUp": gdjs.Boss_32FightCode.GDHealthPickUpObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDHealthPickUp2Objects2Objects = Hashtable.newFrom({"HealthPickUp2": gdjs.Boss_32FightCode.GDHealthPickUp2Objects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDSpeedPowerUpObjects2Objects = Hashtable.newFrom({"SpeedPowerUp": gdjs.Boss_32FightCode.GDSpeedPowerUpObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDBulletObjects2Objects = Hashtable.newFrom({"Bullet": gdjs.Boss_32FightCode.GDBulletObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDWooding_95959595building2Objects2Objects = Hashtable.newFrom({"Wooding_building2": gdjs.Boss_32FightCode.GDWooding_9595building2Objects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDShellObjects2Objects = Hashtable.newFrom({"Shell": gdjs.Boss_32FightCode.GDShellObjects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDWooding_95959595building2Objects2Objects = Hashtable.newFrom({"Wooding_building2": gdjs.Boss_32FightCode.GDWooding_9595building2Objects2});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDExplosionObjects2Objects = Hashtable.newFrom({"Explosion": gdjs.Boss_32FightCode.GDExplosionObjects2});
gdjs.Boss_32FightCode.asyncCallback29938620 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Boss_32FightCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Explosion"), gdjs.Boss_32FightCode.GDExplosionObjects3);

{for(var i = 0, len = gdjs.Boss_32FightCode.GDExplosionObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDExplosionObjects3[i].deleteFromScene(runtimeScene);
}
}
gdjs.Boss_32FightCode.localVariables.length = 0;
}
gdjs.Boss_32FightCode.idToCallbackMap.set(29938620, gdjs.Boss_32FightCode.asyncCallback29938620);
gdjs.Boss_32FightCode.eventsList18 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Boss_32FightCode.localVariables);
for (const obj of gdjs.Boss_32FightCode.GDExplosionObjects2) asyncObjectsList.addObject("Explosion", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Boss_32FightCode.asyncCallback29938620(runtimeScene, asyncObjectsList)), 29938620, asyncObjectsList);
}
}

}


};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDExplosion3Objects2Objects = Hashtable.newFrom({"Explosion3": gdjs.Boss_32FightCode.GDExplosion3Objects2});
gdjs.Boss_32FightCode.eventsList19 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);
gdjs.copyArray(runtimeScene.getObjects("Shell"), gdjs.Boss_32FightCode.GDShellObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDShellObjects2Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDShellObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDShellObjects2[i].getVariableNumber(gdjs.Boss_32FightCode.GDShellObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDShellObjects2[k] = gdjs.Boss_32FightCode.GDShellObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDShellObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2 */
/* Reuse gdjs.Boss_32FightCode.GDShellObjects2 */
gdjs.Boss_32FightCode.GDExplosionObjects2.length = 0;

{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].returnVariable(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getVariables().getFromIndex(0)).sub(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(14).add(10);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDExplosionObjects2Objects, (( gdjs.Boss_32FightCode.GDShellObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDShellObjects2[0].getPointX("")), (( gdjs.Boss_32FightCode.GDShellObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDShellObjects2[0].getPointY("")), "");
}
{gdjs.evtTools.sound.playSound(runtimeScene, "JDSherbert - Pixel Explosions SFX Pack - Explosion (Small - 2).mp3", false, 20, 1);
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDShellObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDShellObjects2[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Boss_32FightCode.eventsList10(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2);
gdjs.copyArray(runtimeScene.getObjects("Shell"), gdjs.Boss_32FightCode.GDShellObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDShellObjects2Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDShellObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDShellObjects2[i].getVariableNumber(gdjs.Boss_32FightCode.GDShellObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDShellObjects2[k] = gdjs.Boss_32FightCode.GDShellObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDShellObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2 */
/* Reuse gdjs.Boss_32FightCode.GDShellObjects2 */
gdjs.Boss_32FightCode.GDExplosionObjects2.length = 0;

{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2[i].getVariables().getFromIndex(4)).sub(15);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDExplosionObjects2Objects, (( gdjs.Boss_32FightCode.GDShellObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDShellObjects2[0].getPointX("")), (( gdjs.Boss_32FightCode.GDShellObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDShellObjects2[0].getPointY("")), "");
}
{gdjs.evtTools.sound.playSound(runtimeScene, "JDSherbert - Pixel Explosions SFX Pack - Explosion (Small - 2).mp3", false, 20, 1);
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDShellObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDShellObjects2[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Boss_32FightCode.eventsList11(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bullet"), gdjs.Boss_32FightCode.GDBulletObjects2);
gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDBulletObjects2Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDBulletObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDBulletObjects2[i].getVariableNumber(gdjs.Boss_32FightCode.GDBulletObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDBulletObjects2[k] = gdjs.Boss_32FightCode.GDBulletObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDBulletObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDBulletObjects2 */
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2[i].getVariables().getFromIndex(4)).sub(3);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDBulletObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDBulletObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bullet"), gdjs.Boss_32FightCode.GDBulletObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDBulletObjects2Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDBulletObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDBulletObjects2[i].getVariableNumber(gdjs.Boss_32FightCode.GDBulletObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDBulletObjects2[k] = gdjs.Boss_32FightCode.GDBulletObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDBulletObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDBulletObjects2 */
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].returnVariable(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getVariables().getFromIndex(0)).sub(3);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDBulletObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDBulletObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2);

for (gdjs.Boss_32FightCode.forEachIndex3 = 0;gdjs.Boss_32FightCode.forEachIndex3 < gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2.length;++gdjs.Boss_32FightCode.forEachIndex3) {
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length = 0;


gdjs.Boss_32FightCode.forEachTemporary3 = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2[gdjs.Boss_32FightCode.forEachIndex3];
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.push(gdjs.Boss_32FightCode.forEachTemporary3);
let isConditionTrue_0 = false;
if (true) {

{ //Subevents: 
gdjs.Boss_32FightCode.eventsList13(runtimeScene);} //Subevents end.
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getVariableNumber(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getVariables().getFromIndex(0)) <= 0 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Player_tank_turrent"), gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects2);
gdjs.Boss_32FightCode.GDExplosion3Objects2.length = 0;

gdjs.Boss_32FightCode.GDGameOverObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDExplosion3Objects2Objects, (( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[0].getPointX("")), (( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[0].getPointY("")), "");
}
{gdjs.evtTools.sound.playSound(runtimeScene, "JDSherbert - Pixel Explosions SFX Pack - Explosion (Large - 2).mp3", false, 50, 1);
}
{gdjs.evtsExt__CameraShake__SetDefaultRotationAmplitude.func(runtimeScene, 2, null);
}
{gdjs.evtsExt__CameraShake__SetDefaultShakingFrequency.func(runtimeScene, 40, null);
}
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 1, 0.1, 0.2, null);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDGameOverObjects2Objects, (( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[0].getPointX("")), (( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[0].getPointY("")) - 100, "");
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects2[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Boss_32FightCode.eventsList15(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Building1"), gdjs.Boss_32FightCode.GDBuilding1Objects2);
gdjs.copyArray(runtimeScene.getObjects("Building2"), gdjs.Boss_32FightCode.GDBuilding2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Building5"), gdjs.Boss_32FightCode.GDBuilding5Objects2);
gdjs.copyArray(runtimeScene.getObjects("Building_Hilicoperpad"), gdjs.Boss_32FightCode.GDBuilding_9595HilicoperpadObjects2);
gdjs.copyArray(runtimeScene.getObjects("CommandCenter"), gdjs.Boss_32FightCode.GDCommandCenterObjects2);
gdjs.copyArray(runtimeScene.getObjects("Destroyed_buldings"), gdjs.Boss_32FightCode.GDDestroyed_9595buldingsObjects2);
gdjs.copyArray(runtimeScene.getObjects("Forifications1_circle"), gdjs.Boss_32FightCode.GDForifications1_9595circleObjects2);
gdjs.copyArray(runtimeScene.getObjects("Generator"), gdjs.Boss_32FightCode.GDGeneratorObjects2);
gdjs.copyArray(runtimeScene.getObjects("MedCenter"), gdjs.Boss_32FightCode.GDMedCenterObjects2);
gdjs.copyArray(runtimeScene.getObjects("Rock1"), gdjs.Boss_32FightCode.GDRock1Objects2);
gdjs.copyArray(runtimeScene.getObjects("Rock2"), gdjs.Boss_32FightCode.GDRock2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Shell"), gdjs.Boss_32FightCode.GDShellObjects2);
gdjs.copyArray(runtimeScene.getObjects("Tent"), gdjs.Boss_32FightCode.GDTentObjects2);
gdjs.copyArray(runtimeScene.getObjects("Tent2"), gdjs.Boss_32FightCode.GDTent2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Tent3"), gdjs.Boss_32FightCode.GDTent3Objects2);
gdjs.copyArray(runtimeScene.getObjects("Tree1"), gdjs.Boss_32FightCode.GDTree1Objects2);
gdjs.copyArray(runtimeScene.getObjects("Tree1_colour2"), gdjs.Boss_32FightCode.GDTree1_9595colour2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Tree2"), gdjs.Boss_32FightCode.GDTree2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Tree2_colour2"), gdjs.Boss_32FightCode.GDTree2_9595colour2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Watchtower"), gdjs.Boss_32FightCode.GDWatchtowerObjects2);
gdjs.copyArray(runtimeScene.getObjects("Wooding_building"), gdjs.Boss_32FightCode.GDWooding_9595buildingObjects2);
gdjs.copyArray(runtimeScene.getObjects("Wooding_building2"), gdjs.Boss_32FightCode.GDWooding_9595building2Objects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDShellObjects2Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDTree1Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTree2Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTree1_95959595colour2Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDRock1Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDRock2Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTree2_95959595colour2Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDDestroyed_95959595buldingsObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDGeneratorObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDWooding_95959595buildingObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDWatchtowerObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDBuilding_95959595HilicoperpadObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTentObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDForifications1_95959595circleObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDBuilding1Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDBuilding2Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDBuilding5Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDMedCenterObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDCommandCenterObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTent2Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTent3Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDWooding_95959595building2Objects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDShellObjects2 */
gdjs.Boss_32FightCode.GDExplosionObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDExplosionObjects2Objects, (( gdjs.Boss_32FightCode.GDShellObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDShellObjects2[0].getPointX("")), (( gdjs.Boss_32FightCode.GDShellObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDShellObjects2[0].getPointY("")), "");
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDShellObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDShellObjects2[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "JDSherbert - Pixel Explosions SFX Pack - Explosion (Small - 2).mp3", false, 13, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Building1"), gdjs.Boss_32FightCode.GDBuilding1Objects2);
gdjs.copyArray(runtimeScene.getObjects("Building2"), gdjs.Boss_32FightCode.GDBuilding2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Building5"), gdjs.Boss_32FightCode.GDBuilding5Objects2);
gdjs.copyArray(runtimeScene.getObjects("Building_Hilicoperpad"), gdjs.Boss_32FightCode.GDBuilding_9595HilicoperpadObjects2);
gdjs.copyArray(runtimeScene.getObjects("Bullet"), gdjs.Boss_32FightCode.GDBulletObjects2);
gdjs.copyArray(runtimeScene.getObjects("CommandCenter"), gdjs.Boss_32FightCode.GDCommandCenterObjects2);
gdjs.copyArray(runtimeScene.getObjects("Destroyed_buldings"), gdjs.Boss_32FightCode.GDDestroyed_9595buldingsObjects2);
gdjs.copyArray(runtimeScene.getObjects("Forifications1_circle"), gdjs.Boss_32FightCode.GDForifications1_9595circleObjects2);
gdjs.copyArray(runtimeScene.getObjects("Generator"), gdjs.Boss_32FightCode.GDGeneratorObjects2);
gdjs.copyArray(runtimeScene.getObjects("MedCenter"), gdjs.Boss_32FightCode.GDMedCenterObjects2);
gdjs.copyArray(runtimeScene.getObjects("Rock1"), gdjs.Boss_32FightCode.GDRock1Objects2);
gdjs.copyArray(runtimeScene.getObjects("Rock2"), gdjs.Boss_32FightCode.GDRock2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Tent"), gdjs.Boss_32FightCode.GDTentObjects2);
gdjs.copyArray(runtimeScene.getObjects("Tent2"), gdjs.Boss_32FightCode.GDTent2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Tent3"), gdjs.Boss_32FightCode.GDTent3Objects2);
gdjs.copyArray(runtimeScene.getObjects("Tree1"), gdjs.Boss_32FightCode.GDTree1Objects2);
gdjs.copyArray(runtimeScene.getObjects("Tree1_colour2"), gdjs.Boss_32FightCode.GDTree1_9595colour2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Tree2"), gdjs.Boss_32FightCode.GDTree2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Tree2_colour2"), gdjs.Boss_32FightCode.GDTree2_9595colour2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Watchtower"), gdjs.Boss_32FightCode.GDWatchtowerObjects2);
gdjs.copyArray(runtimeScene.getObjects("Wooding_building"), gdjs.Boss_32FightCode.GDWooding_9595buildingObjects2);
gdjs.copyArray(runtimeScene.getObjects("Wooding_building2"), gdjs.Boss_32FightCode.GDWooding_9595building2Objects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDBulletObjects2Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDTree1Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTree2Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTree1_95959595colour2Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDRock1Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDRock2Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTree2_95959595colour2Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDDestroyed_95959595buldingsObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDGeneratorObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDWooding_95959595buildingObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDWatchtowerObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDBuilding_95959595HilicoperpadObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTentObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDForifications1_95959595circleObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDBuilding1Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDBuilding2Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDBuilding5Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDMedCenterObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDCommandCenterObjects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTent2Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTent3Objects2ObjectsGDgdjs_9546Boss_959532FightCode_9546GDWooding_95959595building2Objects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDBulletObjects2 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDBulletObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDBulletObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("PlayerHealthBar"), gdjs.Boss_32FightCode.GDPlayerHealthBarObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayerHealthBarObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayerHealthBarObjects2[i].SetValue((gdjs.RuntimeObject.getVariableNumber(((gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[0].getVariables()).getFromIndex(0))) / 10, null);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2);

for (gdjs.Boss_32FightCode.forEachIndex3 = 0;gdjs.Boss_32FightCode.forEachIndex3 < gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2.length;++gdjs.Boss_32FightCode.forEachIndex3) {
gdjs.copyArray(runtimeScene.getObjects("EnemyHealthBar"), gdjs.Boss_32FightCode.GDEnemyHealthBarObjects3);
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length = 0;


gdjs.Boss_32FightCode.forEachTemporary3 = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2[gdjs.Boss_32FightCode.forEachIndex3];
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.push(gdjs.Boss_32FightCode.forEachTemporary3);
let isConditionTrue_0 = false;
if (true) {
{gdjs.evtTools.linkedObjects.pickObjectsLinkedTo(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemyHealthBarObjects3Objects, (gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length !== 0 ? gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[0] : null), null);
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemyHealthBarObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemyHealthBarObjects3[i].SetValue(((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[0].getVariables()).getFromIndex(4).getAsNumber(), null);
}
}

{ //Subevents: 
gdjs.Boss_32FightCode.eventsList16(runtimeScene);} //Subevents end.
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Star"), gdjs.Boss_32FightCode.GDStarObjects2);

for (gdjs.Boss_32FightCode.forEachIndex3 = 0;gdjs.Boss_32FightCode.forEachIndex3 < gdjs.Boss_32FightCode.GDStarObjects2.length;++gdjs.Boss_32FightCode.forEachIndex3) {
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3);
gdjs.Boss_32FightCode.GDStarObjects3.length = 0;


gdjs.Boss_32FightCode.forEachTemporary3 = gdjs.Boss_32FightCode.GDStarObjects2[gdjs.Boss_32FightCode.forEachIndex3];
gdjs.Boss_32FightCode.GDStarObjects3.push(gdjs.Boss_32FightCode.forEachTemporary3);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDStarObjects3Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects3Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(29928756);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "universfield-video-game-bonus-323603.mp3", false, 60, 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(5).add(1);
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDStarObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDStarObjects3[i].deleteFromScene(runtimeScene);
}
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("HealthUpgrade"), gdjs.Boss_32FightCode.GDHealthUpgradeObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDHealthUpgradeObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getVariableNumber(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getVariables().getFromIndex(4)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDHealthUpgradeObjects2 */
gdjs.copyArray(runtimeScene.getObjects("PlayerHealthBar"), gdjs.Boss_32FightCode.GDPlayerHealthBarObjects2);
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].returnVariable(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getVariables().getFromIndex(3)).setNumber(150);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayerHealthBarObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayerHealthBarObjects2[i].SetMaxValue(15, null);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDHealthUpgradeObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDHealthUpgradeObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("HealthUpgrade"), gdjs.Boss_32FightCode.GDHealthUpgradeObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDHealthUpgradeObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getVariableNumber(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getVariables().getFromIndex(4)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDHealthUpgradeObjects2 */
gdjs.copyArray(runtimeScene.getObjects("PlayerHealthBar"), gdjs.Boss_32FightCode.GDPlayerHealthBarObjects2);
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].returnVariable(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getVariables().getFromIndex(3)).setNumber(200);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayerHealthBarObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayerHealthBarObjects2[i].SetMaxValue(20, null);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDHealthUpgradeObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDHealthUpgradeObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("HealthPickUp"), gdjs.Boss_32FightCode.GDHealthPickUpObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDHealthPickUpObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDHealthPickUpObjects2 */
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].returnVariable(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getVariables().getFromIndex(0)).add(50);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDHealthPickUpObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDHealthPickUpObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("HealthPickUp2"), gdjs.Boss_32FightCode.GDHealthPickUp2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDHealthPickUp2Objects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDHealthPickUp2Objects2 */
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].returnVariable(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getVariables().getFromIndex(0)).setNumber((gdjs.RuntimeObject.getVariableNumber(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getVariables().getFromIndex(3))));
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDHealthPickUp2Objects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDHealthPickUp2Objects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);
gdjs.copyArray(runtimeScene.getObjects("SpeedPowerUp"), gdjs.Boss_32FightCode.GDSpeedPowerUpObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDSpeedPowerUpObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2 */
/* Reuse gdjs.Boss_32FightCode.GDSpeedPowerUpObjects2 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").setMaxSpeed(170);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDSpeedPowerUpObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDSpeedPowerUpObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bullet"), gdjs.Boss_32FightCode.GDBulletObjects2);
gdjs.copyArray(runtimeScene.getObjects("Wooding_building2"), gdjs.Boss_32FightCode.GDWooding_9595building2Objects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDBulletObjects2Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDWooding_95959595building2Objects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDBulletObjects2 */
/* Reuse gdjs.Boss_32FightCode.GDWooding_9595building2Objects2 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDBulletObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDBulletObjects2[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDWooding_9595building2Objects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDWooding_9595building2Objects2[i].returnVariable(gdjs.Boss_32FightCode.GDWooding_9595building2Objects2[i].getVariables().getFromIndex(1)).sub(3);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Shell"), gdjs.Boss_32FightCode.GDShellObjects2);
gdjs.copyArray(runtimeScene.getObjects("Wooding_building2"), gdjs.Boss_32FightCode.GDWooding_9595building2Objects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDShellObjects2Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDWooding_95959595building2Objects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDShellObjects2 */
/* Reuse gdjs.Boss_32FightCode.GDWooding_9595building2Objects2 */
gdjs.Boss_32FightCode.GDExplosionObjects2.length = 0;

{for(var i = 0, len = gdjs.Boss_32FightCode.GDWooding_9595building2Objects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDWooding_9595building2Objects2[i].returnVariable(gdjs.Boss_32FightCode.GDWooding_9595building2Objects2[i].getVariables().getFromIndex(1)).sub(15);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDExplosionObjects2Objects, (( gdjs.Boss_32FightCode.GDShellObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDShellObjects2[0].getPointX("")), (( gdjs.Boss_32FightCode.GDShellObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDShellObjects2[0].getPointY("")), "");
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDShellObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDShellObjects2[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Boss_32FightCode.eventsList18(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Wooding_building2"), gdjs.Boss_32FightCode.GDWooding_9595building2Objects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDWooding_9595building2Objects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDWooding_9595building2Objects2[i].getVariableNumber(gdjs.Boss_32FightCode.GDWooding_9595building2Objects2[i].getVariables().getFromIndex(1)) <= 0 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDWooding_9595building2Objects2[k] = gdjs.Boss_32FightCode.GDWooding_9595building2Objects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDWooding_9595building2Objects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);
/* Reuse gdjs.Boss_32FightCode.GDWooding_9595building2Objects2 */
gdjs.Boss_32FightCode.GDExplosion3Objects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDExplosion3Objects2Objects, (( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[0].getPointX("")), (( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[0].getPointY("")), "");
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDWooding_9595building2Objects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDWooding_9595building2Objects2[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "JDSherbert - Pixel Explosions SFX Pack - Explosion (Large - 2).mp3", false, 50, 1);
}
{gdjs.evtsExt__CameraShake__SetDefaultRotationAmplitude.func(runtimeScene, 2, null);
}
{gdjs.evtsExt__CameraShake__SetDefaultShakingFrequency.func(runtimeScene, 40, null);
}
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 1, 0.1, 0.2, null);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1[i].getVariableNumber(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1[i].getVariables().getFromIndex(0)) > (gdjs.RuntimeObject.getVariableNumber(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1[i].getVariables().getFromIndex(3))) ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1[i].returnVariable(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1[i].getVariables().getFromIndex(0)).setNumber(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1[i].getVariables().getFromIndex(3).getAsNumber());
}
}
}

}


};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDTree1Objects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTree2Objects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTree1_95959595colour2Objects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDRock1Objects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDRock2Objects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTree2_95959595colour2Objects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDDestroyed_95959595buldingsObjects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDGeneratorObjects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDWooding_95959595buildingObjects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDWatchtowerObjects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDBuilding_95959595HilicoperpadObjects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTentObjects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDForifications1_95959595circleObjects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDBuilding1Objects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDBuilding2Objects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDBuilding5Objects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDMedCenterObjects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDCommandCenterObjects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTent2Objects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTent3Objects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDWooding_95959595building2Objects3Objects = Hashtable.newFrom({"Tree1": gdjs.Boss_32FightCode.GDTree1Objects3, "Tree2": gdjs.Boss_32FightCode.GDTree2Objects3, "Tree1_colour2": gdjs.Boss_32FightCode.GDTree1_9595colour2Objects3, "Rock1": gdjs.Boss_32FightCode.GDRock1Objects3, "Rock2": gdjs.Boss_32FightCode.GDRock2Objects3, "Tree2_colour2": gdjs.Boss_32FightCode.GDTree2_9595colour2Objects3, "Destroyed_buldings": gdjs.Boss_32FightCode.GDDestroyed_9595buldingsObjects3, "Generator": gdjs.Boss_32FightCode.GDGeneratorObjects3, "Wooding_building": gdjs.Boss_32FightCode.GDWooding_9595buildingObjects3, "Watchtower": gdjs.Boss_32FightCode.GDWatchtowerObjects3, "Building_Hilicoperpad": gdjs.Boss_32FightCode.GDBuilding_9595HilicoperpadObjects3, "Tent": gdjs.Boss_32FightCode.GDTentObjects3, "Forifications1_circle": gdjs.Boss_32FightCode.GDForifications1_9595circleObjects3, "Building1": gdjs.Boss_32FightCode.GDBuilding1Objects3, "Building2": gdjs.Boss_32FightCode.GDBuilding2Objects3, "Building5": gdjs.Boss_32FightCode.GDBuilding5Objects3, "MedCenter": gdjs.Boss_32FightCode.GDMedCenterObjects3, "CommandCenter": gdjs.Boss_32FightCode.GDCommandCenterObjects3, "Tent2": gdjs.Boss_32FightCode.GDTent2Objects3, "Tent3": gdjs.Boss_32FightCode.GDTent3Objects3, "Wooding_building2": gdjs.Boss_32FightCode.GDWooding_9595building2Objects3});
gdjs.Boss_32FightCode.asyncCallback29953764 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Boss_32FightCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4);

{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4[i].returnVariable(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4[i].getVariables().getFromIndex(6)).setBoolean(true);
}
}
gdjs.Boss_32FightCode.localVariables.length = 0;
}
gdjs.Boss_32FightCode.idToCallbackMap.set(29953764, gdjs.Boss_32FightCode.asyncCallback29953764);
gdjs.Boss_32FightCode.eventsList20 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Boss_32FightCode.localVariables);
for (const obj of gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3) asyncObjectsList.addObject("Player_Tank_body", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.5), (runtimeScene) => (gdjs.Boss_32FightCode.asyncCallback29953764(runtimeScene, asyncObjectsList)), 29953764, asyncObjectsList);
}
}

}


};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDBulletObjects3Objects = Hashtable.newFrom({"Bullet": gdjs.Boss_32FightCode.GDBulletObjects3});
gdjs.Boss_32FightCode.eventsList21 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
/* Reuse gdjs.Boss_32FightCode.GDBulletObjects3 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDBulletObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDBulletObjects3[i].getBehavior("Scale").setScale(0.3);
}
}
}

}


};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDShellObjects3Objects = Hashtable.newFrom({"Shell": gdjs.Boss_32FightCode.GDShellObjects3});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDBulletObjects3Objects = Hashtable.newFrom({"Bullet": gdjs.Boss_32FightCode.GDBulletObjects3});
gdjs.Boss_32FightCode.eventsList22 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
/* Reuse gdjs.Boss_32FightCode.GDBulletObjects3 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDBulletObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDBulletObjects3[i].getBehavior("Scale").setScale(0.3);
}
}
}

}


};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDShellObjects2Objects = Hashtable.newFrom({"Shell": gdjs.Boss_32FightCode.GDShellObjects2});
gdjs.Boss_32FightCode.eventsList23 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Building1"), gdjs.Boss_32FightCode.GDBuilding1Objects3);
gdjs.copyArray(runtimeScene.getObjects("Building2"), gdjs.Boss_32FightCode.GDBuilding2Objects3);
gdjs.copyArray(runtimeScene.getObjects("Building5"), gdjs.Boss_32FightCode.GDBuilding5Objects3);
gdjs.copyArray(runtimeScene.getObjects("Building_Hilicoperpad"), gdjs.Boss_32FightCode.GDBuilding_9595HilicoperpadObjects3);
gdjs.copyArray(runtimeScene.getObjects("CommandCenter"), gdjs.Boss_32FightCode.GDCommandCenterObjects3);
gdjs.copyArray(runtimeScene.getObjects("Destroyed_buldings"), gdjs.Boss_32FightCode.GDDestroyed_9595buldingsObjects3);
gdjs.copyArray(runtimeScene.getObjects("EnemyHealthBar"), gdjs.Boss_32FightCode.GDEnemyHealthBarObjects3);
gdjs.copyArray(runtimeScene.getObjects("Forifications1_circle"), gdjs.Boss_32FightCode.GDForifications1_9595circleObjects3);
gdjs.copyArray(runtimeScene.getObjects("Generator"), gdjs.Boss_32FightCode.GDGeneratorObjects3);
gdjs.copyArray(runtimeScene.getObjects("MedCenter"), gdjs.Boss_32FightCode.GDMedCenterObjects3);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3);
gdjs.copyArray(runtimeScene.getObjects("Player_tank_turrent"), gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3);
gdjs.copyArray(runtimeScene.getObjects("Rock1"), gdjs.Boss_32FightCode.GDRock1Objects3);
gdjs.copyArray(runtimeScene.getObjects("Rock2"), gdjs.Boss_32FightCode.GDRock2Objects3);
gdjs.copyArray(runtimeScene.getObjects("Shell"), gdjs.Boss_32FightCode.GDShellObjects3);
gdjs.copyArray(runtimeScene.getObjects("Tent"), gdjs.Boss_32FightCode.GDTentObjects3);
gdjs.copyArray(runtimeScene.getObjects("Tent2"), gdjs.Boss_32FightCode.GDTent2Objects3);
gdjs.copyArray(runtimeScene.getObjects("Tent3"), gdjs.Boss_32FightCode.GDTent3Objects3);
gdjs.copyArray(runtimeScene.getObjects("Transition"), gdjs.Boss_32FightCode.GDTransitionObjects3);
gdjs.copyArray(runtimeScene.getObjects("Tree1"), gdjs.Boss_32FightCode.GDTree1Objects3);
gdjs.copyArray(runtimeScene.getObjects("Tree1_colour2"), gdjs.Boss_32FightCode.GDTree1_9595colour2Objects3);
gdjs.copyArray(runtimeScene.getObjects("Tree2"), gdjs.Boss_32FightCode.GDTree2Objects3);
gdjs.copyArray(runtimeScene.getObjects("Tree2_colour2"), gdjs.Boss_32FightCode.GDTree2_9595colour2Objects3);
gdjs.copyArray(runtimeScene.getObjects("Watchtower"), gdjs.Boss_32FightCode.GDWatchtowerObjects3);
gdjs.copyArray(runtimeScene.getObjects("Wooding_building"), gdjs.Boss_32FightCode.GDWooding_9595buildingObjects3);
gdjs.copyArray(runtimeScene.getObjects("Wooding_building2"), gdjs.Boss_32FightCode.GDWooding_9595building2Objects3);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3[i].setY((( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[0].getPointY("")));
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3[i].setX((( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[0].getPointX("")));
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].separateFromObjectsList(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDTree1Objects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTree2Objects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTree1_95959595colour2Objects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDRock1Objects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDRock2Objects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTree2_95959595colour2Objects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDDestroyed_95959595buldingsObjects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDGeneratorObjects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDWooding_95959595buildingObjects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDWatchtowerObjects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDBuilding_95959595HilicoperpadObjects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTentObjects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDForifications1_95959595circleObjects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDBuilding1Objects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDBuilding2Objects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDBuilding5Objects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDMedCenterObjects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDCommandCenterObjects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTent2Objects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDTent3Objects3ObjectsGDgdjs_9546Boss_959532FightCode_9546GDWooding_95959595building2Objects3Objects, false);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDShellObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDShellObjects3[i].getBehavior("Scale").setScale(0.5);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemyHealthBarObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemyHealthBarObjects3[i].getBehavior("Resizable").setSize(90, 17);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDTransitionObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDTransitionObjects3[i].setX((( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[0].getPointX("")));
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDTransitionObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDTransitionObjects3[i].setY((( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[0].getPointY("")));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Player_tank_turrent"), gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3[i].getBehavior("Animation").setAnimationIndex(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_tank_turrent"), gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3[0].getAngleToPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0))) > 165);
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3 */
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(gdjs.evtTools.common.mod(Math.round((( gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3[0].getAngleToPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0))) / 45) + 8, 8));
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_tank_turrent"), gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3[0].getAngleToPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0))) < 150);
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3 */
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(gdjs.evtTools.common.mod(Math.round((( gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3[0].getAngleToPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0))) / 45) + 8, 8));
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_tank_turrent"), gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3[i].getBehavior("Animation").getAnimationIndex() != gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3[k] = gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3[i].getBehavior("Animation").setAnimationIndex(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)));
}
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(-15.2);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(15.2);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 5);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(-15.2);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 7);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(15.2);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].getVariableBoolean(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].getVariables().getFromIndex(1), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].returnVariable(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].getVariables().getFromIndex(5)).add(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].getVariableBoolean(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].getVariables().getFromIndex(1), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].getVariableBoolean(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].getVariables().getFromIndex(6), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3 */
{gdjs.evtTools.sound.playSound(runtimeScene, "762x39 Spray MP3 (mp3cut.net).mp3", false, 35, 1);
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].returnVariable(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].getVariables().getFromIndex(6)).setBoolean(false);
}
}

{ //Subevents
gdjs.Boss_32FightCode.eventsList20(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].getVariableNumber(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].getVariables().getFromIndex(5)) >= 4 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].returnVariable(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].getVariables().getFromIndex(1)).setBoolean(false);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].returnVariable(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].getVariables().getFromIndex(5)).setNumber(0);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].resetTimer("BulletCoolDown");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].getVariableBoolean(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].getVariables().getFromIndex(1), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].getTimerElapsedTimeInSecondsOrNaN("BulletCoolDown") >= 3 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].returnVariable(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].getVariables().getFromIndex(1)).setBoolean(true);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].removeTimer("BulletCoolDown");
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Bullet"), gdjs.Boss_32FightCode.GDBulletObjects3);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDBulletObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDBulletObjects3[i].getBehavior("Scale").setScale(0.3);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].getVariableBoolean(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].getVariables().getFromIndex(1), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() == 1);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player_tank_turrent"), gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3);
gdjs.Boss_32FightCode.GDBulletObjects3.length = 0;

{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3[i].getBehavior("FireBullet").Fire((gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3[i].getPointX("Shooting_point")), (gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3[i].getPointY("Shooting_point")), gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDBulletObjects3Objects, gdjs.evtTools.common.mod(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) * 45 + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)) + 360, 360), 300, null);
}
}

{ //Subevents
gdjs.Boss_32FightCode.eventsList21(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].getTimerElapsedTimeInSecondsOrNaN("ShellFireRate") >= 5 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() == 1);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Bullet"), gdjs.Boss_32FightCode.GDBulletObjects3);
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3 */
gdjs.copyArray(runtimeScene.getObjects("Player_tank_turrent"), gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3);
gdjs.Boss_32FightCode.GDShellObjects3.length = 0;

{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3[i].getBehavior("FireBullet").Fire((gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3[i].getPointX("Shooting_point")), (gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3[i].getPointY("Shooting_point")), gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDShellObjects3Objects, gdjs.evtTools.common.mod(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) * 45 + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)) + 360, 360), 300, null);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDBulletObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDBulletObjects3[i].getBehavior("Scale").setScale(0.01);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].resetTimer("ShellFireRate");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].getVariableBoolean(gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i].getVariables().getFromIndex(1), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() == 2);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player_tank_turrent"), gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3);
gdjs.Boss_32FightCode.GDBulletObjects3.length = 0;

{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3[i].getBehavior("FireBullet").FireTowardPosition((gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3[i].getPointX("Shooting_point")), (gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3[i].getPointY("Shooting_point")), gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDBulletObjects3Objects, gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), 300, null);
}
}

{ //Subevents
gdjs.Boss_32FightCode.eventsList22(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getTimerElapsedTimeInSecondsOrNaN("ShellFireRate") >= 5 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() == 2);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Player_tank_turrent"), gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects2);
gdjs.Boss_32FightCode.GDShellObjects2.length = 0;

{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects2[i].getBehavior("FireBullet").FireTowardPosition((gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects2[i].getPointX("Shooting_point")), (gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects2[i].getPointY("Shooting_point")), gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDShellObjects2Objects, gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), 300, null);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].resetTimer("ShellFireRate");
}
}
}

}


};gdjs.Boss_32FightCode.eventsList24 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").isUsingControl("Left") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("Animation").setAnimationName("left");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").isUsingControl("Up") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("Animation").setAnimationName("up");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").isUsingControl("Down") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("Animation").setAnimationName("down");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").isUsingControl("Right") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("Animation").setAnimationName("right");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").isUsingControl("Left") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").isUsingControl("Up") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("Animation").setAnimationName("left-up");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").isUsingControl("Right") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").isUsingControl("Up") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("Animation").setAnimationName("right-up");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").isUsingControl("Left") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").isUsingControl("Down") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("Animation").setAnimationName("left-down");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").isUsingControl("Right") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").isUsingControl("Down") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("Animation").setAnimationName("right-down");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").simulateControl("Up");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").simulateControl("Left");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "s");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").simulateControl("Down");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").simulateControl("Right");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").simulateControl("Up");
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").simulateControl("Left");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").simulateControl("Up");
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").simulateControl("Right");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "s");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").simulateControl("Down");
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").simulateControl("Right");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "s");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1[i].getBehavior("TopDownMovement").simulateControl("Down");
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1[i].getBehavior("TopDownMovement").simulateControl("Left");
}
}
}

}


};gdjs.Boss_32FightCode.eventsList25 = function(runtimeScene) {

{


gdjs.Boss_32FightCode.eventsList23(runtimeScene);
}


{


gdjs.Boss_32FightCode.eventsList24(runtimeScene);
}


};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects3Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDSpawnStarterObjects3Objects = Hashtable.newFrom({"SpawnStarter": gdjs.Boss_32FightCode.GDSpawnStarterObjects3});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595spawnerObjects3Objects = Hashtable.newFrom({"Enemy_spawner": gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects3});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects3Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595turretObjects3Objects = Hashtable.newFrom({"Enemy_tank_turret": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemyHealthBarObjects3Objects = Hashtable.newFrom({"EnemyHealthBar": gdjs.Boss_32FightCode.GDEnemyHealthBarObjects3});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects3Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDHardSpawnStarterObjects3Objects = Hashtable.newFrom({"HardSpawnStarter": gdjs.Boss_32FightCode.GDHardSpawnStarterObjects3});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDHard_95959595Tank_95959595SpawnerObjects3Objects = Hashtable.newFrom({"Hard_Tank_Spawner": gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects3});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects3Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595turretObjects3Objects = Hashtable.newFrom({"Enemy_tank_turret": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemyHealthBarObjects3Objects = Hashtable.newFrom({"EnemyHealthBar": gdjs.Boss_32FightCode.GDEnemyHealthBarObjects3});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects3Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDBossSpawnStarterObjects3Objects = Hashtable.newFrom({"BossSpawnStarter": gdjs.Boss_32FightCode.GDBossSpawnStarterObjects3});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595turretObjects4Objects = Hashtable.newFrom({"Enemy_tank_turret": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemyHealthBarObjects4Objects = Hashtable.newFrom({"EnemyHealthBar": gdjs.Boss_32FightCode.GDEnemyHealthBarObjects4});
gdjs.Boss_32FightCode.eventsList26 = function(runtimeScene) {

};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595turretObjects4Objects = Hashtable.newFrom({"Enemy_tank_turret": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595turretObjects4Objects = Hashtable.newFrom({"Enemy_tank_turret": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4});
gdjs.Boss_32FightCode.eventsList27 = function(runtimeScene) {

};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemyHealthBarObjects4Objects = Hashtable.newFrom({"EnemyHealthBar": gdjs.Boss_32FightCode.GDEnemyHealthBarObjects4});
gdjs.Boss_32FightCode.eventsList28 = function(runtimeScene) {

};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects3Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemyHealthBarObjects3Objects = Hashtable.newFrom({"EnemyHealthBar": gdjs.Boss_32FightCode.GDEnemyHealthBarObjects3});
gdjs.Boss_32FightCode.eventsList29 = function(runtimeScene) {

};gdjs.Boss_32FightCode.eventsList30 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3);
gdjs.copyArray(runtimeScene.getObjects("SpawnStarter"), gdjs.Boss_32FightCode.GDSpawnStarterObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects3Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDSpawnStarterObjects3Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(8).setBoolean(true);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "Enemy_tank_spawner") >= 3;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() < 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(8).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Enemy_spawner"), gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects3);
gdjs.Boss_32FightCode.GDEnemyHealthBarObjects3.length = 0;

gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length = 0;

gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = 0;

{gdjs.evtTools.object.pickRandomObject(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595spawnerObjects3Objects);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects3Objects, (( gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects3.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects3[0].getPointX("")), (( gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects3.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects3[0].getPointY("")), "");
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getVariables().getFromIndex(0)).setNumber((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getPointX("")));
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getVariables().getFromIndex(1)).setNumber((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getPointY("")));
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getVariables().getFromIndex(4)).setNumber(50);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595turretObjects3Objects, (( gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects3.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects3[0].getPointX("")), (( gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects3.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects3[0].getPointY("")), "");
}
{gdjs.evtTools.linkedObjects.linkObjects(runtimeScene, (gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length !== 0 ? gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[0] : null), (gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length !== 0 ? gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[0] : null));
}
{runtimeScene.getScene().getVariables().getFromIndex(4).add(1);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemyHealthBarObjects3Objects, (( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[0].getPointX("HealthBar")) - 53, (( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[0].getPointY("HealthBar")) - 20, "");
}
{gdjs.evtTools.linkedObjects.linkObjects(runtimeScene, (gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length !== 0 ? gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[0] : null), (gdjs.Boss_32FightCode.GDEnemyHealthBarObjects3.length !== 0 ? gdjs.Boss_32FightCode.GDEnemyHealthBarObjects3[0] : null));
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].resetTimer("PathUpdate");
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].resetTimer("ShellFireRate");
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Enemy_tank_spawner");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("HardSpawnStarter"), gdjs.Boss_32FightCode.GDHardSpawnStarterObjects3);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects3Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDHardSpawnStarterObjects3Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(9).setBoolean(true);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "Enemy_tank_spawnerhard") >= 2;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() < 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(9).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Hard_Tank_Spawner"), gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects3);
gdjs.Boss_32FightCode.GDEnemyHealthBarObjects3.length = 0;

gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length = 0;

gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = 0;

{gdjs.evtTools.object.pickRandomObject(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDHard_95959595Tank_95959595SpawnerObjects3Objects);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects3Objects, (( gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects3.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects3[0].getPointX("")), (( gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects3.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects3[0].getPointY("")), "");
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getVariables().getFromIndex(0)).setNumber((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getPointX("")));
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getVariables().getFromIndex(1)).setNumber((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getPointY("")));
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getVariables().getFromIndex(5)).setString("HardPathfindingEnemy");
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getVariables().getFromIndex(4)).setNumber(85);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595turretObjects3Objects, (( gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects3.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects3[0].getPointX("")), (( gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects3.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects3[0].getPointY("")), "");
}
{gdjs.evtTools.linkedObjects.linkObjects(runtimeScene, (gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length !== 0 ? gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[0] : null), (gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length !== 0 ? gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[0] : null));
}
{runtimeScene.getScene().getVariables().getFromIndex(7).add(1);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Enemy_tank_spawnerhard");
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].resetTimer("ShellFireRate");
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].resetTimer("PathUpdate");
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemyHealthBarObjects3Objects, (( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[0].getPointX("HealthBar")) - 53, (( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[0].getPointY("HealthBar")) - 20, "");
}
{gdjs.evtTools.linkedObjects.linkObjects(runtimeScene, (gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length !== 0 ? gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[0] : null), (gdjs.Boss_32FightCode.GDEnemyHealthBarObjects3.length !== 0 ? gdjs.Boss_32FightCode.GDEnemyHealthBarObjects3[0] : null));
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemyHealthBarObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemyHealthBarObjects3[i].SetMaxValue(85, null);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BossSpawnStarter"), gdjs.Boss_32FightCode.GDBossSpawnStarterObjects3);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects3Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDBossSpawnStarterObjects3Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(11).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() == 5);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(10).setBoolean(true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BossTankSpawner"), gdjs.Boss_32FightCode.GDBossTankSpawnerObjects3);

for (gdjs.Boss_32FightCode.forEachIndex4 = 0;gdjs.Boss_32FightCode.forEachIndex4 < gdjs.Boss_32FightCode.GDBossTankSpawnerObjects3.length;++gdjs.Boss_32FightCode.forEachIndex4) {
gdjs.Boss_32FightCode.GDEnemyHealthBarObjects4.length = 0;

gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length = 0;

gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length = 0;

gdjs.Boss_32FightCode.GDBossTankSpawnerObjects4.length = 0;


gdjs.Boss_32FightCode.forEachTemporary4 = gdjs.Boss_32FightCode.GDBossTankSpawnerObjects3[gdjs.Boss_32FightCode.forEachIndex4];
gdjs.Boss_32FightCode.GDBossTankSpawnerObjects4.push(gdjs.Boss_32FightCode.forEachTemporary4);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(10).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(29999924);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects4Objects, (( gdjs.Boss_32FightCode.GDBossTankSpawnerObjects4.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDBossTankSpawnerObjects4[0].getPointX("")), (( gdjs.Boss_32FightCode.GDBossTankSpawnerObjects4.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDBossTankSpawnerObjects4[0].getPointY("")), "");
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(0)).setNumber((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getPointX("")));
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(1)).setNumber((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getPointY("")));
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(5)).setString("BossPathfindingEnemy");
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(4)).setNumber(100);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595turretObjects4Objects, (( gdjs.Boss_32FightCode.GDBossTankSpawnerObjects4.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDBossTankSpawnerObjects4[0].getPointX("")), (( gdjs.Boss_32FightCode.GDBossTankSpawnerObjects4.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDBossTankSpawnerObjects4[0].getPointY("")), "");
}
{gdjs.evtTools.linkedObjects.linkObjects(runtimeScene, (gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length !== 0 ? gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0] : null), (gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length !== 0 ? gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[0] : null));
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].resetTimer("ShellFireRate");
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].resetTimer("PathUpdate");
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemyHealthBarObjects4Objects, (( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getPointX("HealthBar")) - 53, (( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getPointY("HealthBar")) - 20, "");
}
{gdjs.evtTools.linkedObjects.linkObjects(runtimeScene, (gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length !== 0 ? gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0] : null), (gdjs.Boss_32FightCode.GDEnemyHealthBarObjects4.length !== 0 ? gdjs.Boss_32FightCode.GDEnemyHealthBarObjects4[0] : null));
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemyHealthBarObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemyHealthBarObjects4[i].SetMaxValue(100, null);
}
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3);

for (gdjs.Boss_32FightCode.forEachIndex4 = 0;gdjs.Boss_32FightCode.forEachIndex4 < gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length;++gdjs.Boss_32FightCode.forEachIndex4) {
gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4);
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length = 0;


gdjs.Boss_32FightCode.forEachTemporary4 = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[gdjs.Boss_32FightCode.forEachIndex4];
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.push(gdjs.Boss_32FightCode.forEachTemporary4);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.linkedObjects.pickObjectsLinkedTo(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595turretObjects4Objects, (gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length !== 0 ? gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0] : null), null);
if (isConditionTrue_0) {
{gdjs.evtTools.linkedObjects.pickObjectsLinkedTo(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595turretObjects4Objects, (gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length !== 0 ? gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0] : null), null);
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].setX((( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getPointX("")));
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].setY((( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getPointY("")));
}
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3);

for (gdjs.Boss_32FightCode.forEachIndex4 = 0;gdjs.Boss_32FightCode.forEachIndex4 < gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length;++gdjs.Boss_32FightCode.forEachIndex4) {
gdjs.copyArray(runtimeScene.getObjects("EnemyHealthBar"), gdjs.Boss_32FightCode.GDEnemyHealthBarObjects4);
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length = 0;


gdjs.Boss_32FightCode.forEachTemporary4 = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[gdjs.Boss_32FightCode.forEachIndex4];
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.push(gdjs.Boss_32FightCode.forEachTemporary4);
let isConditionTrue_0 = false;
if (true) {
{gdjs.evtTools.linkedObjects.pickObjectsLinkedTo(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemyHealthBarObjects4Objects, (gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length !== 0 ? gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0] : null), null);
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemyHealthBarObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemyHealthBarObjects4[i].setX((( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getPointX("HealthBar")) - 53);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemyHealthBarObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemyHealthBarObjects4[i].setY((( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getPointY("HealthBar")) - 20);
}
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2);

for (gdjs.Boss_32FightCode.forEachIndex3 = 0;gdjs.Boss_32FightCode.forEachIndex3 < gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2.length;++gdjs.Boss_32FightCode.forEachIndex3) {
gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3);
gdjs.Boss_32FightCode.GDEnemyHealthBarObjects3.length = 0;

gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = 0;


gdjs.Boss_32FightCode.forEachTemporary3 = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2[gdjs.Boss_32FightCode.forEachIndex3];
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.push(gdjs.Boss_32FightCode.forEachTemporary3);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.object.pickNearestObject(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects3Objects, (( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[0].getPointX("")), (( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[0].getPointY("")));
}
{gdjs.evtTools.linkedObjects.linkObjects(runtimeScene, (gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length !== 0 ? gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[0] : null), (gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length !== 0 ? gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[0] : null));
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getVariables().getFromIndex(5)).setString("Non-Pathfinding");
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getVariables().getFromIndex(4)).setNumber(50);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].resetTimer("ShellFireRate");
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemyHealthBarObjects3Objects, (( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[0].getPointX("HealthBar")), (( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[0].getPointY("HealthBar")), "");
}
{gdjs.evtTools.linkedObjects.linkObjects(runtimeScene, (gdjs.Boss_32FightCode.GDEnemyHealthBarObjects3.length !== 0 ? gdjs.Boss_32FightCode.GDEnemyHealthBarObjects3[0] : null), (gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length !== 0 ? gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[0] : null));
}
}
}

}


};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5});
gdjs.Boss_32FightCode.eventsList31 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects, 2000, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects, 200, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getTimerElapsedTimeInSecondsOrNaN("PathUpdate") >= 2 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5 */
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("Pathfinding").moveTo(runtimeScene, (( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5[0].getPointX("")), (( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5[0].getPointY("")));
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].resetTimer("PathUpdate");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects, 300, true);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].activateBehavior("Pathfinding", true);
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects, 200, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].activateBehavior("Pathfinding", false);
}
}
}

}


};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects3Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5});
gdjs.Boss_32FightCode.eventsList32 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects, 200, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects, 700, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getTimerElapsedTimeInSecondsOrNaN("PathUpdate") >= 2 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5 */
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("Pathfinding").moveTo(runtimeScene, (( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5[0].getPointX("")), (( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5[0].getPointY("")));
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].resetTimer("PathUpdate");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects, 300, true);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].activateBehavior("Pathfinding", true);
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects, 200, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].activateBehavior("Pathfinding", false);
}
}
}

}


};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5});
gdjs.Boss_32FightCode.eventsList33 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects, 200, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects, 700, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getTimerElapsedTimeInSecondsOrNaN("PathUpdate") >= 2 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5 */
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("Pathfinding").moveTo(runtimeScene, (( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5[0].getPointX("")), (( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5[0].getPointY("")));
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].resetTimer("PathUpdate");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects, 300, true);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].activateBehavior("Pathfinding", true);
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects, 200, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].activateBehavior("Pathfinding", false);
}
}
}

}


};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDDownMarkerObjects5Objects = Hashtable.newFrom({"DownMarker": gdjs.Boss_32FightCode.GDDownMarkerObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDUpMarkerObjects5Objects = Hashtable.newFrom({"UpMarker": gdjs.Boss_32FightCode.GDUpMarkerObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDLeftMarkerObjects5Objects = Hashtable.newFrom({"LeftMarker": gdjs.Boss_32FightCode.GDLeftMarkerObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDRightMarkerObjects5Objects = Hashtable.newFrom({"RightMarker": gdjs.Boss_32FightCode.GDRightMarkerObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDDownLeftMarkerObjects5Objects = Hashtable.newFrom({"DownLeftMarker": gdjs.Boss_32FightCode.GDDownLeftMarkerObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDDownRightMarkerObjects5Objects = Hashtable.newFrom({"DownRightMarker": gdjs.Boss_32FightCode.GDDownRightMarkerObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDUpLeftMarkerObjects5Objects = Hashtable.newFrom({"UpLeftMarker": gdjs.Boss_32FightCode.GDUpLeftMarkerObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDUpRightMarkerObjects5Objects = Hashtable.newFrom({"UpRightMarker": gdjs.Boss_32FightCode.GDUpRightMarkerObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4});
gdjs.Boss_32FightCode.eventsList34 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getVariableString(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)) == "Up" ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("TopDownMovement").simulateControl("Up");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getVariableString(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)) == "Down" ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("TopDownMovement").simulateControl("Down");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getVariableString(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)) == "Left" ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("TopDownMovement").simulateControl("Left");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getVariableString(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)) == "Right" ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("TopDownMovement").simulateControl("Right");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getVariableString(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)) == "DownLeft" ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("TopDownMovement").simulateControl("Down");
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("TopDownMovement").simulateControl("Left");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getVariableString(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)) == "DownRight" ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("TopDownMovement").simulateControl("Down");
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("TopDownMovement").simulateControl("Right");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getVariableString(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)) == "UpLeft" ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("TopDownMovement").simulateControl("Up");
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("TopDownMovement").simulateControl("Left");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getVariableString(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)) == "UpRight" ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("TopDownMovement").simulateControl("Up");
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("TopDownMovement").simulateControl("Right");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("DownMarker"), gdjs.Boss_32FightCode.GDDownMarkerObjects5);
gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDDownMarkerObjects5Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)).setString("Down");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("UpMarker"), gdjs.Boss_32FightCode.GDUpMarkerObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDUpMarkerObjects5Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)).setString("Up");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("LeftMarker"), gdjs.Boss_32FightCode.GDLeftMarkerObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDLeftMarkerObjects5Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)).setString("Left");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("RightMarker"), gdjs.Boss_32FightCode.GDRightMarkerObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDRightMarkerObjects5Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)).setString("Right");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("DownLeftMarker"), gdjs.Boss_32FightCode.GDDownLeftMarkerObjects5);
gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDDownLeftMarkerObjects5Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)).setString("DownLeft");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("DownRightMarker"), gdjs.Boss_32FightCode.GDDownRightMarkerObjects5);
gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDDownRightMarkerObjects5Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)).setString("DownRight");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("UpLeftMarker"), gdjs.Boss_32FightCode.GDUpLeftMarkerObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDUpLeftMarkerObjects5Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)).setString("UpLeft");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("UpRightMarker"), gdjs.Boss_32FightCode.GDUpRightMarkerObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDUpRightMarkerObjects5Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)).setString("UpRight");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects, 250, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5[i].activateBehavior("TopDownMovement", false);
}
}
}

}


{

/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4 */
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects4Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects, 300, true);
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].activateBehavior("TopDownMovement", true);
}
}
}

}


};gdjs.Boss_32FightCode.eventsList35 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariableString(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(5)) == "Non-Pathfinding" ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].activateBehavior("Pathfinding", false);
}
}

{ //Subevents
gdjs.Boss_32FightCode.eventsList34(runtimeScene);} //End of subevents
}

}


};gdjs.Boss_32FightCode.eventsList36 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getVariableBoolean(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getVariables().getFromIndex(8), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3);

for (gdjs.Boss_32FightCode.forEachIndex4 = 0;gdjs.Boss_32FightCode.forEachIndex4 < gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length;++gdjs.Boss_32FightCode.forEachIndex4) {
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length = 0;


gdjs.Boss_32FightCode.forEachTemporary4 = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[gdjs.Boss_32FightCode.forEachIndex4];
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.push(gdjs.Boss_32FightCode.forEachTemporary4);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariableString(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(5)) == "PathFinding" ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length = k;
if (isConditionTrue_0) {
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].activateBehavior("TopDownMovement", false);
}
}

{ //Subevents: 
gdjs.Boss_32FightCode.eventsList31(runtimeScene);} //Subevents end.
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].separateFromObjectsList(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects3Objects, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3);

for (gdjs.Boss_32FightCode.forEachIndex4 = 0;gdjs.Boss_32FightCode.forEachIndex4 < gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length;++gdjs.Boss_32FightCode.forEachIndex4) {
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length = 0;


gdjs.Boss_32FightCode.forEachTemporary4 = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[gdjs.Boss_32FightCode.forEachIndex4];
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.push(gdjs.Boss_32FightCode.forEachTemporary4);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariableString(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(5)) == "HardPathfindingEnemy" ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length = k;
if (isConditionTrue_0) {
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].activateBehavior("TopDownMovement", false);
}
}

{ //Subevents: 
gdjs.Boss_32FightCode.eventsList32(runtimeScene);} //Subevents end.
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3);

for (gdjs.Boss_32FightCode.forEachIndex4 = 0;gdjs.Boss_32FightCode.forEachIndex4 < gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length;++gdjs.Boss_32FightCode.forEachIndex4) {
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length = 0;


gdjs.Boss_32FightCode.forEachTemporary4 = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[gdjs.Boss_32FightCode.forEachIndex4];
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.push(gdjs.Boss_32FightCode.forEachTemporary4);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariableString(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(5)) == "BossPathfindingEnemy" ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length = k;
if (isConditionTrue_0) {
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].activateBehavior("TopDownMovement", false);
}
}

{ //Subevents: 
gdjs.Boss_32FightCode.eventsList33(runtimeScene);} //Subevents end.
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2);

for (gdjs.Boss_32FightCode.forEachIndex3 = 0;gdjs.Boss_32FightCode.forEachIndex3 < gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2.length;++gdjs.Boss_32FightCode.forEachIndex3) {
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length = 0;


gdjs.Boss_32FightCode.forEachTemporary3 = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2[gdjs.Boss_32FightCode.forEachIndex3];
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.push(gdjs.Boss_32FightCode.forEachTemporary3);
let isConditionTrue_0 = false;
if (true) {

{ //Subevents: 
gdjs.Boss_32FightCode.eventsList35(runtimeScene);} //Subevents end.
}
}

}


};gdjs.Boss_32FightCode.eventsList37 = function(runtimeScene) {

};gdjs.Boss_32FightCode.mapOf = Hashtable.newFrom({});
gdjs.Boss_32FightCode.eventsList38 = function(runtimeScene) {

};gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDShellObjects4Objects = Hashtable.newFrom({"Shell": gdjs.Boss_32FightCode.GDShellObjects4});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDShellObjects4Objects = Hashtable.newFrom({"Shell": gdjs.Boss_32FightCode.GDShellObjects4});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDShellObjects4Objects = Hashtable.newFrom({"Shell": gdjs.Boss_32FightCode.GDShellObjects4});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDShellObjects4Objects = Hashtable.newFrom({"Shell": gdjs.Boss_32FightCode.GDShellObjects4});
gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4});
gdjs.Boss_32FightCode.eventsList39 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4);

{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber((( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[0].getAnimation()));
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() == 7);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(15.2);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() == 5);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(-15.2);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() == 3);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(15.2);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(-15.2);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4);
gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects4Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects, 850, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].getTimerElapsedTimeInSecondsOrNaN("ShellFireRate") >= 6 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].getVariableBoolean(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].getVariables().getFromIndex(2), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariableString(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(5)) == "PathFinding" ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4 */
gdjs.Boss_32FightCode.GDShellObjects4.length = 0;

{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].getBehavior("FireBullet").Fire((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].getPointX("Enemy_shooting_point")), (gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].getPointY("Enemy_shooting_point")), gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDShellObjects4Objects, gdjs.evtTools.common.mod(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2)) * 45 + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3)) + 360, 360), 200, null);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].resetTimer("ShellFireRate");
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDShellObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDShellObjects4[i].returnVariable(gdjs.Boss_32FightCode.GDShellObjects4[i].getVariables().getFromIndex(0)).setNumber(2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4);
gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects4Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects, 850, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].getTimerElapsedTimeInSecondsOrNaN("ShellFireRate") >= 5 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].getVariableBoolean(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].getVariables().getFromIndex(2), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariableString(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(5)) == "Non-Pathfinding" ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4 */
gdjs.Boss_32FightCode.GDShellObjects4.length = 0;

{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].getBehavior("FireBullet").Fire((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].getPointX("Enemy_shooting_point")), (gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].getPointY("Enemy_shooting_point")), gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDShellObjects4Objects, gdjs.evtTools.common.mod(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2)) * 45 + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3)) + 360, 360), 200, null);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].resetTimer("ShellFireRate");
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDShellObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDShellObjects4[i].returnVariable(gdjs.Boss_32FightCode.GDShellObjects4[i].getVariables().getFromIndex(0)).setNumber(2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4);
gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects4Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects, 850, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].getTimerElapsedTimeInSecondsOrNaN("ShellFireRate") >= 5 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].getVariableBoolean(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].getVariables().getFromIndex(2), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariableString(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(5)) == "HardPathfindingEnemy" ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4 */
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4 */
gdjs.Boss_32FightCode.GDShellObjects4.length = 0;

{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].getBehavior("FireBullet").FireTowardObject((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].getPointX("Enemy_shooting_point")), (gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].getPointY("Enemy_shooting_point")), gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDShellObjects4Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects, 275, null);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].resetTimer("ShellFireRate");
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDShellObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDShellObjects4[i].returnVariable(gdjs.Boss_32FightCode.GDShellObjects4[i].getVariables().getFromIndex(0)).setNumber(2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4);
gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDEnemy_95959595tank_95959595bodyObjects4Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects, 850, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].getTimerElapsedTimeInSecondsOrNaN("ShellFireRate") >= 4 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].getVariableBoolean(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].getVariables().getFromIndex(2), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariableString(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(5)) == "BossPathfindingEnemy" ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4 */
/* Reuse gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4 */
gdjs.Boss_32FightCode.GDShellObjects4.length = 0;

{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].getBehavior("FireBullet").FireTowardObject((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].getPointX("Enemy_shooting_point")), (gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].getPointY("Enemy_shooting_point")), gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDShellObjects4Objects, gdjs.Boss_32FightCode.mapOfGDgdjs_9546Boss_959532FightCode_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects, 300, null);
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].resetTimer("ShellFireRate");
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDShellObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDShellObjects4[i].returnVariable(gdjs.Boss_32FightCode.GDShellObjects4[i].getVariables().getFromIndex(0)).setNumber(2);
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


{


let isConditionTrue_0 = false;
{
}

}


{


let isConditionTrue_0 = false;
{
}

}


{


let isConditionTrue_0 = false;
{
}

}


};gdjs.Boss_32FightCode.eventsList40 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3);

for (gdjs.Boss_32FightCode.forEachIndex4 = 0;gdjs.Boss_32FightCode.forEachIndex4 < gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length;++gdjs.Boss_32FightCode.forEachIndex4) {
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length = 0;


gdjs.Boss_32FightCode.forEachTemporary4 = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[gdjs.Boss_32FightCode.forEachIndex4];
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.push(gdjs.Boss_32FightCode.forEachTemporary4);
let isConditionTrue_0 = false;
if (true) {
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].getVariables().getFromIndex(2)).setBoolean(false);
}
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3);

for (gdjs.Boss_32FightCode.forEachIndex4 = 0;gdjs.Boss_32FightCode.forEachIndex4 < gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length;++gdjs.Boss_32FightCode.forEachIndex4) {
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4);
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length = 0;


gdjs.Boss_32FightCode.forEachTemporary4 = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[gdjs.Boss_32FightCode.forEachIndex4];
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.push(gdjs.Boss_32FightCode.forEachTemporary4);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
isConditionTrue_1 = gdjs.evtTools.object.raycastObjectToPosition(gdjs.Boss_32FightCode.mapOf, (( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[0].getPointX("Enemy_shooting_point")), (( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[0].getPointY("Enemy_shooting_point")), (( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4[0].getCenterXInScene()), (( gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4.length === 0 ) ? 0 :gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4[0].getCenterYInScene()), runtimeScene.getScene().getVariables().get("RayHitX"), runtimeScene.getScene().getVariables().get("RayHitY"), false);
isConditionTrue_0 = !isConditionTrue_1;
}
if (isConditionTrue_0) {
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4[i].getVariables().getFromIndex(2)).setBoolean(true);
}
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2);

for (gdjs.Boss_32FightCode.forEachIndex3 = 0;gdjs.Boss_32FightCode.forEachIndex3 < gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2.length;++gdjs.Boss_32FightCode.forEachIndex3) {
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = 0;


gdjs.Boss_32FightCode.forEachTemporary3 = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2[gdjs.Boss_32FightCode.forEachIndex3];
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.push(gdjs.Boss_32FightCode.forEachTemporary3);
let isConditionTrue_0 = false;
if (true) {

{ //Subevents: 
gdjs.Boss_32FightCode.eventsList39(runtimeScene);} //Subevents end.
}
}

}


};gdjs.Boss_32FightCode.eventsList41 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3);
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.common.mod((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getAngleToObject((gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length !== 0 ? gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3[0] : null))) + 360, 360));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) >= 337.5 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( !(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").getAnimationName() == "right") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").setAnimationName("right");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) < 22.5 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( !(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").getAnimationName() == "right") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").setAnimationName("right");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) >= 22.5 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) < 67.5 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( !(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").getAnimationName() == "right-down") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").setAnimationName("right-down");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) >= 67.5 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) < 112.5 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( !(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").getAnimationName() == "down") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").setAnimationName("down");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) >= 112.5 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) < 157.5 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( !(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").getAnimationName() == "left-down") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").setAnimationName("left-down");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) >= 157.5 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) < 202.5 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( !(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").getAnimationName() == "left") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").setAnimationName("left");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) >= 202.5 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) < 247.5 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( !(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").getAnimationName() == "left-up") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").setAnimationName("left-up");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) >= 247.5 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) < 292.5 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( !(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").getAnimationName() == "up") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").setAnimationName("up");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2[i].getVariableNumber(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2[i].getVariables().getFromIndex(0)) >= 292.5 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2[i].getVariableNumber(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2[i].getVariables().getFromIndex(0)) < 337.5 ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2.length;i<l;++i) {
    if ( !(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2[i].getBehavior("Animation").getAnimationName() == "right-up") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2[i].getBehavior("Animation").setAnimationName("right-up");
}
}
}

}


};gdjs.Boss_32FightCode.eventsList42 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4);

{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(0)).setNumber((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getPointX("")));
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(1)).setNumber((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getPointY("")));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4);

{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(3)).setNumber(gdjs.evtTools.common.distanceBetweenPositions((gdjs.RuntimeObject.getVariableNumber(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(0))), (gdjs.RuntimeObject.getVariableNumber(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(1))), (gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getPointX("")), (gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getPointY(""))));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4);

{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(2)).setNumber((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Pathfinding").getMovementAngle()));
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(3).getAsNumber() > 0.1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() >= 157.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() < 202.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( !(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").getAnimationName() == "left") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").setAnimationName("left");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(3).getAsNumber() > 0.1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() >= 247.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() < 292.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( !(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").getAnimationName() == "up") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").setAnimationName("up");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(3).getAsNumber() > 0.1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() >= 67.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() < 112.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( !(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").getAnimationName() == "down") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").setAnimationName("down");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(3).getAsNumber() > 0.1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() >= 202.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() < 247.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( !(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").getAnimationName() == "left-up") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").setAnimationName("left-up");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(3).getAsNumber() > 0.1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() >= 292.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() < 337.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( !(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").getAnimationName() == "right-up") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").setAnimationName("right-up");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(3).getAsNumber() > 0.1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() >= 112.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() < 157.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( !(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").getAnimationName() == "left-down") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").setAnimationName("left-down");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(3).getAsNumber() > 0.1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() >= 22.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() < 67.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( !(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").getAnimationName() == "right-down") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").setAnimationName("right-down");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(3).getAsNumber() > 0.1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() >= 337.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( !(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").getAnimationName() == "right") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").setAnimationName("right");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(3).getAsNumber() > 0.1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() < 22.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( !(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").getAnimationName() == "right") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").setAnimationName("right");
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4);

{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(0)).setNumber((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getPointX("")));
}
}
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].returnVariable(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(1)).setNumber((gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4[i].getPointY("")));
}
}
}

}


};gdjs.Boss_32FightCode.eventsList43 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2);

for (gdjs.Boss_32FightCode.forEachIndex3 = 0;gdjs.Boss_32FightCode.forEachIndex3 < gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2.length;++gdjs.Boss_32FightCode.forEachIndex3) {
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length = 0;


gdjs.Boss_32FightCode.forEachTemporary3 = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2[gdjs.Boss_32FightCode.forEachIndex3];
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.push(gdjs.Boss_32FightCode.forEachTemporary3);
let isConditionTrue_0 = false;
if (true) {

{ //Subevents: 
gdjs.Boss_32FightCode.eventsList42(runtimeScene);} //Subevents end.
}
}

}


};gdjs.Boss_32FightCode.eventsList44 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("TopDownMovement").isUsingControl("Up") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("Animation").setAnimationName("up");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("TopDownMovement").isUsingControl("Down") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("Animation").setAnimationName("down");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("TopDownMovement").isUsingControl("Right") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("Animation").setAnimationName("right");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("TopDownMovement").isUsingControl("Left") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("Animation").setAnimationName("left");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("TopDownMovement").isUsingControl("Left") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("TopDownMovement").isUsingControl("Up") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("Animation").setAnimationName("left-up");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("TopDownMovement").isUsingControl("Left") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("TopDownMovement").isUsingControl("Down") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("Animation").setAnimationName("left-down");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("TopDownMovement").isUsingControl("Right") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("TopDownMovement").isUsingControl("Up") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("Animation").setAnimationName("right-up");
}
}
}

}


{

gdjs.copyArray(gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2, gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("TopDownMovement").isUsingControl("Right") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("TopDownMovement").isUsingControl("Down") ) {
        isConditionTrue_0 = true;
        gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[k] = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3 */
{for(var i = 0, len = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("Animation").setAnimationName("right-down");
}
}
}

}


};gdjs.Boss_32FightCode.eventsList45 = function(runtimeScene) {

{


gdjs.Boss_32FightCode.eventsList30(runtimeScene);
}


{


gdjs.Boss_32FightCode.eventsList36(runtimeScene);
}


{


gdjs.Boss_32FightCode.eventsList40(runtimeScene);
}


{


gdjs.Boss_32FightCode.eventsList41(runtimeScene);
}


{


gdjs.Boss_32FightCode.eventsList43(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects1);

for (gdjs.Boss_32FightCode.forEachIndex2 = 0;gdjs.Boss_32FightCode.forEachIndex2 < gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects1.length;++gdjs.Boss_32FightCode.forEachIndex2) {
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2.length = 0;


gdjs.Boss_32FightCode.forEachTemporary2 = gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects1[gdjs.Boss_32FightCode.forEachIndex2];
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2.push(gdjs.Boss_32FightCode.forEachTemporary2);
let isConditionTrue_0 = false;
if (true) {

{ //Subevents: 
gdjs.Boss_32FightCode.eventsList44(runtimeScene);} //Subevents end.
}
}

}


};gdjs.Boss_32FightCode.eventsList46 = function(runtimeScene) {

{


gdjs.Boss_32FightCode.eventsList2(runtimeScene);
}


{


gdjs.Boss_32FightCode.eventsList7(runtimeScene);
}


{


gdjs.Boss_32FightCode.eventsList8(runtimeScene);
}


{


gdjs.Boss_32FightCode.eventsList9(runtimeScene);
}


{


gdjs.Boss_32FightCode.eventsList19(runtimeScene);
}


{


gdjs.Boss_32FightCode.eventsList25(runtimeScene);
}


{


gdjs.Boss_32FightCode.eventsList45(runtimeScene);
}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Boss_32FightCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Boss_32FightCode.GDShellObjects1.length = 0;
gdjs.Boss_32FightCode.GDShellObjects2.length = 0;
gdjs.Boss_32FightCode.GDShellObjects3.length = 0;
gdjs.Boss_32FightCode.GDShellObjects4.length = 0;
gdjs.Boss_32FightCode.GDShellObjects5.length = 0;
gdjs.Boss_32FightCode.GDShellObjects6.length = 0;
gdjs.Boss_32FightCode.GDMaintilemapObjects1.length = 0;
gdjs.Boss_32FightCode.GDMaintilemapObjects2.length = 0;
gdjs.Boss_32FightCode.GDMaintilemapObjects3.length = 0;
gdjs.Boss_32FightCode.GDMaintilemapObjects4.length = 0;
gdjs.Boss_32FightCode.GDMaintilemapObjects5.length = 0;
gdjs.Boss_32FightCode.GDMaintilemapObjects6.length = 0;
gdjs.Boss_32FightCode.GDTree1Objects1.length = 0;
gdjs.Boss_32FightCode.GDTree1Objects2.length = 0;
gdjs.Boss_32FightCode.GDTree1Objects3.length = 0;
gdjs.Boss_32FightCode.GDTree1Objects4.length = 0;
gdjs.Boss_32FightCode.GDTree1Objects5.length = 0;
gdjs.Boss_32FightCode.GDTree1Objects6.length = 0;
gdjs.Boss_32FightCode.GDTree1_9595colour2Objects1.length = 0;
gdjs.Boss_32FightCode.GDTree1_9595colour2Objects2.length = 0;
gdjs.Boss_32FightCode.GDTree1_9595colour2Objects3.length = 0;
gdjs.Boss_32FightCode.GDTree1_9595colour2Objects4.length = 0;
gdjs.Boss_32FightCode.GDTree1_9595colour2Objects5.length = 0;
gdjs.Boss_32FightCode.GDTree1_9595colour2Objects6.length = 0;
gdjs.Boss_32FightCode.GDTree2Objects1.length = 0;
gdjs.Boss_32FightCode.GDTree2Objects2.length = 0;
gdjs.Boss_32FightCode.GDTree2Objects3.length = 0;
gdjs.Boss_32FightCode.GDTree2Objects4.length = 0;
gdjs.Boss_32FightCode.GDTree2Objects5.length = 0;
gdjs.Boss_32FightCode.GDTree2Objects6.length = 0;
gdjs.Boss_32FightCode.GDTree2_9595small_9595colour2Objects1.length = 0;
gdjs.Boss_32FightCode.GDTree2_9595small_9595colour2Objects2.length = 0;
gdjs.Boss_32FightCode.GDTree2_9595small_9595colour2Objects3.length = 0;
gdjs.Boss_32FightCode.GDTree2_9595small_9595colour2Objects4.length = 0;
gdjs.Boss_32FightCode.GDTree2_9595small_9595colour2Objects5.length = 0;
gdjs.Boss_32FightCode.GDTree2_9595small_9595colour2Objects6.length = 0;
gdjs.Boss_32FightCode.GDRock1Objects1.length = 0;
gdjs.Boss_32FightCode.GDRock1Objects2.length = 0;
gdjs.Boss_32FightCode.GDRock1Objects3.length = 0;
gdjs.Boss_32FightCode.GDRock1Objects4.length = 0;
gdjs.Boss_32FightCode.GDRock1Objects5.length = 0;
gdjs.Boss_32FightCode.GDRock1Objects6.length = 0;
gdjs.Boss_32FightCode.GDRock2Objects1.length = 0;
gdjs.Boss_32FightCode.GDRock2Objects2.length = 0;
gdjs.Boss_32FightCode.GDRock2Objects3.length = 0;
gdjs.Boss_32FightCode.GDRock2Objects4.length = 0;
gdjs.Boss_32FightCode.GDRock2Objects5.length = 0;
gdjs.Boss_32FightCode.GDRock2Objects6.length = 0;
gdjs.Boss_32FightCode.GDRock3Objects1.length = 0;
gdjs.Boss_32FightCode.GDRock3Objects2.length = 0;
gdjs.Boss_32FightCode.GDRock3Objects3.length = 0;
gdjs.Boss_32FightCode.GDRock3Objects4.length = 0;
gdjs.Boss_32FightCode.GDRock3Objects5.length = 0;
gdjs.Boss_32FightCode.GDRock3Objects6.length = 0;
gdjs.Boss_32FightCode.GDRock_9595colour2Objects1.length = 0;
gdjs.Boss_32FightCode.GDRock_9595colour2Objects2.length = 0;
gdjs.Boss_32FightCode.GDRock_9595colour2Objects3.length = 0;
gdjs.Boss_32FightCode.GDRock_9595colour2Objects4.length = 0;
gdjs.Boss_32FightCode.GDRock_9595colour2Objects5.length = 0;
gdjs.Boss_32FightCode.GDRock_9595colour2Objects6.length = 0;
gdjs.Boss_32FightCode.GDTree2_9595colour2Objects1.length = 0;
gdjs.Boss_32FightCode.GDTree2_9595colour2Objects2.length = 0;
gdjs.Boss_32FightCode.GDTree2_9595colour2Objects3.length = 0;
gdjs.Boss_32FightCode.GDTree2_9595colour2Objects4.length = 0;
gdjs.Boss_32FightCode.GDTree2_9595colour2Objects5.length = 0;
gdjs.Boss_32FightCode.GDTree2_9595colour2Objects6.length = 0;
gdjs.Boss_32FightCode.GDTentObjects1.length = 0;
gdjs.Boss_32FightCode.GDTentObjects2.length = 0;
gdjs.Boss_32FightCode.GDTentObjects3.length = 0;
gdjs.Boss_32FightCode.GDTentObjects4.length = 0;
gdjs.Boss_32FightCode.GDTentObjects5.length = 0;
gdjs.Boss_32FightCode.GDTentObjects6.length = 0;
gdjs.Boss_32FightCode.GDBuilding1Objects1.length = 0;
gdjs.Boss_32FightCode.GDBuilding1Objects2.length = 0;
gdjs.Boss_32FightCode.GDBuilding1Objects3.length = 0;
gdjs.Boss_32FightCode.GDBuilding1Objects4.length = 0;
gdjs.Boss_32FightCode.GDBuilding1Objects5.length = 0;
gdjs.Boss_32FightCode.GDBuilding1Objects6.length = 0;
gdjs.Boss_32FightCode.GDBuilding2Objects1.length = 0;
gdjs.Boss_32FightCode.GDBuilding2Objects2.length = 0;
gdjs.Boss_32FightCode.GDBuilding2Objects3.length = 0;
gdjs.Boss_32FightCode.GDBuilding2Objects4.length = 0;
gdjs.Boss_32FightCode.GDBuilding2Objects5.length = 0;
gdjs.Boss_32FightCode.GDBuilding2Objects6.length = 0;
gdjs.Boss_32FightCode.GDTent2Objects1.length = 0;
gdjs.Boss_32FightCode.GDTent2Objects2.length = 0;
gdjs.Boss_32FightCode.GDTent2Objects3.length = 0;
gdjs.Boss_32FightCode.GDTent2Objects4.length = 0;
gdjs.Boss_32FightCode.GDTent2Objects5.length = 0;
gdjs.Boss_32FightCode.GDTent2Objects6.length = 0;
gdjs.Boss_32FightCode.GDTent3Objects1.length = 0;
gdjs.Boss_32FightCode.GDTent3Objects2.length = 0;
gdjs.Boss_32FightCode.GDTent3Objects3.length = 0;
gdjs.Boss_32FightCode.GDTent3Objects4.length = 0;
gdjs.Boss_32FightCode.GDTent3Objects5.length = 0;
gdjs.Boss_32FightCode.GDTent3Objects6.length = 0;
gdjs.Boss_32FightCode.GDFortifications1Objects1.length = 0;
gdjs.Boss_32FightCode.GDFortifications1Objects2.length = 0;
gdjs.Boss_32FightCode.GDFortifications1Objects3.length = 0;
gdjs.Boss_32FightCode.GDFortifications1Objects4.length = 0;
gdjs.Boss_32FightCode.GDFortifications1Objects5.length = 0;
gdjs.Boss_32FightCode.GDFortifications1Objects6.length = 0;
gdjs.Boss_32FightCode.GDForifications_95952Objects1.length = 0;
gdjs.Boss_32FightCode.GDForifications_95952Objects2.length = 0;
gdjs.Boss_32FightCode.GDForifications_95952Objects3.length = 0;
gdjs.Boss_32FightCode.GDForifications_95952Objects4.length = 0;
gdjs.Boss_32FightCode.GDForifications_95952Objects5.length = 0;
gdjs.Boss_32FightCode.GDForifications_95952Objects6.length = 0;
gdjs.Boss_32FightCode.GDForifications1_9595circleObjects1.length = 0;
gdjs.Boss_32FightCode.GDForifications1_9595circleObjects2.length = 0;
gdjs.Boss_32FightCode.GDForifications1_9595circleObjects3.length = 0;
gdjs.Boss_32FightCode.GDForifications1_9595circleObjects4.length = 0;
gdjs.Boss_32FightCode.GDForifications1_9595circleObjects5.length = 0;
gdjs.Boss_32FightCode.GDForifications1_9595circleObjects6.length = 0;
gdjs.Boss_32FightCode.GDWooding_9595buildingObjects1.length = 0;
gdjs.Boss_32FightCode.GDWooding_9595buildingObjects2.length = 0;
gdjs.Boss_32FightCode.GDWooding_9595buildingObjects3.length = 0;
gdjs.Boss_32FightCode.GDWooding_9595buildingObjects4.length = 0;
gdjs.Boss_32FightCode.GDWooding_9595buildingObjects5.length = 0;
gdjs.Boss_32FightCode.GDWooding_9595buildingObjects6.length = 0;
gdjs.Boss_32FightCode.GDWatchtowerObjects1.length = 0;
gdjs.Boss_32FightCode.GDWatchtowerObjects2.length = 0;
gdjs.Boss_32FightCode.GDWatchtowerObjects3.length = 0;
gdjs.Boss_32FightCode.GDWatchtowerObjects4.length = 0;
gdjs.Boss_32FightCode.GDWatchtowerObjects5.length = 0;
gdjs.Boss_32FightCode.GDWatchtowerObjects6.length = 0;
gdjs.Boss_32FightCode.GDBox1Objects1.length = 0;
gdjs.Boss_32FightCode.GDBox1Objects2.length = 0;
gdjs.Boss_32FightCode.GDBox1Objects3.length = 0;
gdjs.Boss_32FightCode.GDBox1Objects4.length = 0;
gdjs.Boss_32FightCode.GDBox1Objects5.length = 0;
gdjs.Boss_32FightCode.GDBox1Objects6.length = 0;
gdjs.Boss_32FightCode.GDGeneratorObjects1.length = 0;
gdjs.Boss_32FightCode.GDGeneratorObjects2.length = 0;
gdjs.Boss_32FightCode.GDGeneratorObjects3.length = 0;
gdjs.Boss_32FightCode.GDGeneratorObjects4.length = 0;
gdjs.Boss_32FightCode.GDGeneratorObjects5.length = 0;
gdjs.Boss_32FightCode.GDGeneratorObjects6.length = 0;
gdjs.Boss_32FightCode.GDBuilding_9595HilicoperpadObjects1.length = 0;
gdjs.Boss_32FightCode.GDBuilding_9595HilicoperpadObjects2.length = 0;
gdjs.Boss_32FightCode.GDBuilding_9595HilicoperpadObjects3.length = 0;
gdjs.Boss_32FightCode.GDBuilding_9595HilicoperpadObjects4.length = 0;
gdjs.Boss_32FightCode.GDBuilding_9595HilicoperpadObjects5.length = 0;
gdjs.Boss_32FightCode.GDBuilding_9595HilicoperpadObjects6.length = 0;
gdjs.Boss_32FightCode.GDDestroyed_9595buldingsObjects1.length = 0;
gdjs.Boss_32FightCode.GDDestroyed_9595buldingsObjects2.length = 0;
gdjs.Boss_32FightCode.GDDestroyed_9595buldingsObjects3.length = 0;
gdjs.Boss_32FightCode.GDDestroyed_9595buldingsObjects4.length = 0;
gdjs.Boss_32FightCode.GDDestroyed_9595buldingsObjects5.length = 0;
gdjs.Boss_32FightCode.GDDestroyed_9595buldingsObjects6.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects1.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects6.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects1.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects5.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects6.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects1.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects2.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects3.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects4.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects5.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects6.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint1Objects1.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint1Objects2.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint1Objects3.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint1Objects4.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint1Objects5.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint1Objects6.length = 0;
gdjs.Boss_32FightCode.GDUpMarkerObjects1.length = 0;
gdjs.Boss_32FightCode.GDUpMarkerObjects2.length = 0;
gdjs.Boss_32FightCode.GDUpMarkerObjects3.length = 0;
gdjs.Boss_32FightCode.GDUpMarkerObjects4.length = 0;
gdjs.Boss_32FightCode.GDUpMarkerObjects5.length = 0;
gdjs.Boss_32FightCode.GDUpMarkerObjects6.length = 0;
gdjs.Boss_32FightCode.GDDownMarkerObjects1.length = 0;
gdjs.Boss_32FightCode.GDDownMarkerObjects2.length = 0;
gdjs.Boss_32FightCode.GDDownMarkerObjects3.length = 0;
gdjs.Boss_32FightCode.GDDownMarkerObjects4.length = 0;
gdjs.Boss_32FightCode.GDDownMarkerObjects5.length = 0;
gdjs.Boss_32FightCode.GDDownMarkerObjects6.length = 0;
gdjs.Boss_32FightCode.GDEnemySpawnCheckPointObjects1.length = 0;
gdjs.Boss_32FightCode.GDEnemySpawnCheckPointObjects2.length = 0;
gdjs.Boss_32FightCode.GDEnemySpawnCheckPointObjects3.length = 0;
gdjs.Boss_32FightCode.GDEnemySpawnCheckPointObjects4.length = 0;
gdjs.Boss_32FightCode.GDEnemySpawnCheckPointObjects5.length = 0;
gdjs.Boss_32FightCode.GDEnemySpawnCheckPointObjects6.length = 0;
gdjs.Boss_32FightCode.GDExplosionObjects1.length = 0;
gdjs.Boss_32FightCode.GDExplosionObjects2.length = 0;
gdjs.Boss_32FightCode.GDExplosionObjects3.length = 0;
gdjs.Boss_32FightCode.GDExplosionObjects4.length = 0;
gdjs.Boss_32FightCode.GDExplosionObjects5.length = 0;
gdjs.Boss_32FightCode.GDExplosionObjects6.length = 0;
gdjs.Boss_32FightCode.GDExplosion2Objects1.length = 0;
gdjs.Boss_32FightCode.GDExplosion2Objects2.length = 0;
gdjs.Boss_32FightCode.GDExplosion2Objects3.length = 0;
gdjs.Boss_32FightCode.GDExplosion2Objects4.length = 0;
gdjs.Boss_32FightCode.GDExplosion2Objects5.length = 0;
gdjs.Boss_32FightCode.GDExplosion2Objects6.length = 0;
gdjs.Boss_32FightCode.GDExplosion3Objects1.length = 0;
gdjs.Boss_32FightCode.GDExplosion3Objects2.length = 0;
gdjs.Boss_32FightCode.GDExplosion3Objects3.length = 0;
gdjs.Boss_32FightCode.GDExplosion3Objects4.length = 0;
gdjs.Boss_32FightCode.GDExplosion3Objects5.length = 0;
gdjs.Boss_32FightCode.GDExplosion3Objects6.length = 0;
gdjs.Boss_32FightCode.GDExplosion4Objects1.length = 0;
gdjs.Boss_32FightCode.GDExplosion4Objects2.length = 0;
gdjs.Boss_32FightCode.GDExplosion4Objects3.length = 0;
gdjs.Boss_32FightCode.GDExplosion4Objects4.length = 0;
gdjs.Boss_32FightCode.GDExplosion4Objects5.length = 0;
gdjs.Boss_32FightCode.GDExplosion4Objects6.length = 0;
gdjs.Boss_32FightCode.GDWaterExplosionObjects1.length = 0;
gdjs.Boss_32FightCode.GDWaterExplosionObjects2.length = 0;
gdjs.Boss_32FightCode.GDWaterExplosionObjects3.length = 0;
gdjs.Boss_32FightCode.GDWaterExplosionObjects4.length = 0;
gdjs.Boss_32FightCode.GDWaterExplosionObjects5.length = 0;
gdjs.Boss_32FightCode.GDWaterExplosionObjects6.length = 0;
gdjs.Boss_32FightCode.GDExplosion5Objects1.length = 0;
gdjs.Boss_32FightCode.GDExplosion5Objects2.length = 0;
gdjs.Boss_32FightCode.GDExplosion5Objects3.length = 0;
gdjs.Boss_32FightCode.GDExplosion5Objects4.length = 0;
gdjs.Boss_32FightCode.GDExplosion5Objects5.length = 0;
gdjs.Boss_32FightCode.GDExplosion5Objects6.length = 0;
gdjs.Boss_32FightCode.GDPlayerHealthBarObjects1.length = 0;
gdjs.Boss_32FightCode.GDPlayerHealthBarObjects2.length = 0;
gdjs.Boss_32FightCode.GDPlayerHealthBarObjects3.length = 0;
gdjs.Boss_32FightCode.GDPlayerHealthBarObjects4.length = 0;
gdjs.Boss_32FightCode.GDPlayerHealthBarObjects5.length = 0;
gdjs.Boss_32FightCode.GDPlayerHealthBarObjects6.length = 0;
gdjs.Boss_32FightCode.GDEnemyHealthBarObjects1.length = 0;
gdjs.Boss_32FightCode.GDEnemyHealthBarObjects2.length = 0;
gdjs.Boss_32FightCode.GDEnemyHealthBarObjects3.length = 0;
gdjs.Boss_32FightCode.GDEnemyHealthBarObjects4.length = 0;
gdjs.Boss_32FightCode.GDEnemyHealthBarObjects5.length = 0;
gdjs.Boss_32FightCode.GDEnemyHealthBarObjects6.length = 0;
gdjs.Boss_32FightCode.GDBulletObjects1.length = 0;
gdjs.Boss_32FightCode.GDBulletObjects2.length = 0;
gdjs.Boss_32FightCode.GDBulletObjects3.length = 0;
gdjs.Boss_32FightCode.GDBulletObjects4.length = 0;
gdjs.Boss_32FightCode.GDBulletObjects5.length = 0;
gdjs.Boss_32FightCode.GDBulletObjects6.length = 0;
gdjs.Boss_32FightCode.GDBuilding5Objects1.length = 0;
gdjs.Boss_32FightCode.GDBuilding5Objects2.length = 0;
gdjs.Boss_32FightCode.GDBuilding5Objects3.length = 0;
gdjs.Boss_32FightCode.GDBuilding5Objects4.length = 0;
gdjs.Boss_32FightCode.GDBuilding5Objects5.length = 0;
gdjs.Boss_32FightCode.GDBuilding5Objects6.length = 0;
gdjs.Boss_32FightCode.GDMedCenterObjects1.length = 0;
gdjs.Boss_32FightCode.GDMedCenterObjects2.length = 0;
gdjs.Boss_32FightCode.GDMedCenterObjects3.length = 0;
gdjs.Boss_32FightCode.GDMedCenterObjects4.length = 0;
gdjs.Boss_32FightCode.GDMedCenterObjects5.length = 0;
gdjs.Boss_32FightCode.GDMedCenterObjects6.length = 0;
gdjs.Boss_32FightCode.GDLargeTentObjects1.length = 0;
gdjs.Boss_32FightCode.GDLargeTentObjects2.length = 0;
gdjs.Boss_32FightCode.GDLargeTentObjects3.length = 0;
gdjs.Boss_32FightCode.GDLargeTentObjects4.length = 0;
gdjs.Boss_32FightCode.GDLargeTentObjects5.length = 0;
gdjs.Boss_32FightCode.GDLargeTentObjects6.length = 0;
gdjs.Boss_32FightCode.GDCommandCenterObjects1.length = 0;
gdjs.Boss_32FightCode.GDCommandCenterObjects2.length = 0;
gdjs.Boss_32FightCode.GDCommandCenterObjects3.length = 0;
gdjs.Boss_32FightCode.GDCommandCenterObjects4.length = 0;
gdjs.Boss_32FightCode.GDCommandCenterObjects5.length = 0;
gdjs.Boss_32FightCode.GDCommandCenterObjects6.length = 0;
gdjs.Boss_32FightCode.GDAreYouSureObjects1.length = 0;
gdjs.Boss_32FightCode.GDAreYouSureObjects2.length = 0;
gdjs.Boss_32FightCode.GDAreYouSureObjects3.length = 0;
gdjs.Boss_32FightCode.GDAreYouSureObjects4.length = 0;
gdjs.Boss_32FightCode.GDAreYouSureObjects5.length = 0;
gdjs.Boss_32FightCode.GDAreYouSureObjects6.length = 0;
gdjs.Boss_32FightCode.GDPanelAreYouSureObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelAreYouSureObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelAreYouSureObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelAreYouSureObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelAreYouSureObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelAreYouSureObjects6.length = 0;
gdjs.Boss_32FightCode.GDPanelYesObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelYesObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelYesObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelYesObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelYesObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelYesObjects6.length = 0;
gdjs.Boss_32FightCode.GDAnswerYesObjects1.length = 0;
gdjs.Boss_32FightCode.GDAnswerYesObjects2.length = 0;
gdjs.Boss_32FightCode.GDAnswerYesObjects3.length = 0;
gdjs.Boss_32FightCode.GDAnswerYesObjects4.length = 0;
gdjs.Boss_32FightCode.GDAnswerYesObjects5.length = 0;
gdjs.Boss_32FightCode.GDAnswerYesObjects6.length = 0;
gdjs.Boss_32FightCode.GDSpawnStarterObjects1.length = 0;
gdjs.Boss_32FightCode.GDSpawnStarterObjects2.length = 0;
gdjs.Boss_32FightCode.GDSpawnStarterObjects3.length = 0;
gdjs.Boss_32FightCode.GDSpawnStarterObjects4.length = 0;
gdjs.Boss_32FightCode.GDSpawnStarterObjects5.length = 0;
gdjs.Boss_32FightCode.GDSpawnStarterObjects6.length = 0;
gdjs.Boss_32FightCode.GDStarObjects1.length = 0;
gdjs.Boss_32FightCode.GDStarObjects2.length = 0;
gdjs.Boss_32FightCode.GDStarObjects3.length = 0;
gdjs.Boss_32FightCode.GDStarObjects4.length = 0;
gdjs.Boss_32FightCode.GDStarObjects5.length = 0;
gdjs.Boss_32FightCode.GDStarObjects6.length = 0;
gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects1.length = 0;
gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects2.length = 0;
gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects3.length = 0;
gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects4.length = 0;
gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects5.length = 0;
gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects6.length = 0;
gdjs.Boss_32FightCode.GDDownLeftMarkerObjects1.length = 0;
gdjs.Boss_32FightCode.GDDownLeftMarkerObjects2.length = 0;
gdjs.Boss_32FightCode.GDDownLeftMarkerObjects3.length = 0;
gdjs.Boss_32FightCode.GDDownLeftMarkerObjects4.length = 0;
gdjs.Boss_32FightCode.GDDownLeftMarkerObjects5.length = 0;
gdjs.Boss_32FightCode.GDDownLeftMarkerObjects6.length = 0;
gdjs.Boss_32FightCode.GDDownRightMarkerObjects1.length = 0;
gdjs.Boss_32FightCode.GDDownRightMarkerObjects2.length = 0;
gdjs.Boss_32FightCode.GDDownRightMarkerObjects3.length = 0;
gdjs.Boss_32FightCode.GDDownRightMarkerObjects4.length = 0;
gdjs.Boss_32FightCode.GDDownRightMarkerObjects5.length = 0;
gdjs.Boss_32FightCode.GDDownRightMarkerObjects6.length = 0;
gdjs.Boss_32FightCode.GDRightMarkerObjects1.length = 0;
gdjs.Boss_32FightCode.GDRightMarkerObjects2.length = 0;
gdjs.Boss_32FightCode.GDRightMarkerObjects3.length = 0;
gdjs.Boss_32FightCode.GDRightMarkerObjects4.length = 0;
gdjs.Boss_32FightCode.GDRightMarkerObjects5.length = 0;
gdjs.Boss_32FightCode.GDRightMarkerObjects6.length = 0;
gdjs.Boss_32FightCode.GDLeftMarkerObjects1.length = 0;
gdjs.Boss_32FightCode.GDLeftMarkerObjects2.length = 0;
gdjs.Boss_32FightCode.GDLeftMarkerObjects3.length = 0;
gdjs.Boss_32FightCode.GDLeftMarkerObjects4.length = 0;
gdjs.Boss_32FightCode.GDLeftMarkerObjects5.length = 0;
gdjs.Boss_32FightCode.GDLeftMarkerObjects6.length = 0;
gdjs.Boss_32FightCode.GDUpLeftMarkerObjects1.length = 0;
gdjs.Boss_32FightCode.GDUpLeftMarkerObjects2.length = 0;
gdjs.Boss_32FightCode.GDUpLeftMarkerObjects3.length = 0;
gdjs.Boss_32FightCode.GDUpLeftMarkerObjects4.length = 0;
gdjs.Boss_32FightCode.GDUpLeftMarkerObjects5.length = 0;
gdjs.Boss_32FightCode.GDUpLeftMarkerObjects6.length = 0;
gdjs.Boss_32FightCode.GDUpRightMarkerObjects1.length = 0;
gdjs.Boss_32FightCode.GDUpRightMarkerObjects2.length = 0;
gdjs.Boss_32FightCode.GDUpRightMarkerObjects3.length = 0;
gdjs.Boss_32FightCode.GDUpRightMarkerObjects4.length = 0;
gdjs.Boss_32FightCode.GDUpRightMarkerObjects5.length = 0;
gdjs.Boss_32FightCode.GDUpRightMarkerObjects6.length = 0;
gdjs.Boss_32FightCode.GDPlayerStatsObjects1.length = 0;
gdjs.Boss_32FightCode.GDPlayerStatsObjects2.length = 0;
gdjs.Boss_32FightCode.GDPlayerStatsObjects3.length = 0;
gdjs.Boss_32FightCode.GDPlayerStatsObjects4.length = 0;
gdjs.Boss_32FightCode.GDPlayerStatsObjects5.length = 0;
gdjs.Boss_32FightCode.GDPlayerStatsObjects6.length = 0;
gdjs.Boss_32FightCode.GDBossTankSpawnerObjects1.length = 0;
gdjs.Boss_32FightCode.GDBossTankSpawnerObjects2.length = 0;
gdjs.Boss_32FightCode.GDBossTankSpawnerObjects3.length = 0;
gdjs.Boss_32FightCode.GDBossTankSpawnerObjects4.length = 0;
gdjs.Boss_32FightCode.GDBossTankSpawnerObjects5.length = 0;
gdjs.Boss_32FightCode.GDBossTankSpawnerObjects6.length = 0;
gdjs.Boss_32FightCode.GDTransitionObjects1.length = 0;
gdjs.Boss_32FightCode.GDTransitionObjects2.length = 0;
gdjs.Boss_32FightCode.GDTransitionObjects3.length = 0;
gdjs.Boss_32FightCode.GDTransitionObjects4.length = 0;
gdjs.Boss_32FightCode.GDTransitionObjects5.length = 0;
gdjs.Boss_32FightCode.GDTransitionObjects6.length = 0;
gdjs.Boss_32FightCode.GDStarSpawnPointObjects1.length = 0;
gdjs.Boss_32FightCode.GDStarSpawnPointObjects2.length = 0;
gdjs.Boss_32FightCode.GDStarSpawnPointObjects3.length = 0;
gdjs.Boss_32FightCode.GDStarSpawnPointObjects4.length = 0;
gdjs.Boss_32FightCode.GDStarSpawnPointObjects5.length = 0;
gdjs.Boss_32FightCode.GDStarSpawnPointObjects6.length = 0;
gdjs.Boss_32FightCode.GDCollectAllStarsObjects1.length = 0;
gdjs.Boss_32FightCode.GDCollectAllStarsObjects2.length = 0;
gdjs.Boss_32FightCode.GDCollectAllStarsObjects3.length = 0;
gdjs.Boss_32FightCode.GDCollectAllStarsObjects4.length = 0;
gdjs.Boss_32FightCode.GDCollectAllStarsObjects5.length = 0;
gdjs.Boss_32FightCode.GDCollectAllStarsObjects6.length = 0;
gdjs.Boss_32FightCode.GDHardSpawnStarterObjects1.length = 0;
gdjs.Boss_32FightCode.GDHardSpawnStarterObjects2.length = 0;
gdjs.Boss_32FightCode.GDHardSpawnStarterObjects3.length = 0;
gdjs.Boss_32FightCode.GDHardSpawnStarterObjects4.length = 0;
gdjs.Boss_32FightCode.GDHardSpawnStarterObjects5.length = 0;
gdjs.Boss_32FightCode.GDHardSpawnStarterObjects6.length = 0;
gdjs.Boss_32FightCode.GDHealthPickUpObjects1.length = 0;
gdjs.Boss_32FightCode.GDHealthPickUpObjects2.length = 0;
gdjs.Boss_32FightCode.GDHealthPickUpObjects3.length = 0;
gdjs.Boss_32FightCode.GDHealthPickUpObjects4.length = 0;
gdjs.Boss_32FightCode.GDHealthPickUpObjects5.length = 0;
gdjs.Boss_32FightCode.GDHealthPickUpObjects6.length = 0;
gdjs.Boss_32FightCode.GDHealthUpgradeObjects1.length = 0;
gdjs.Boss_32FightCode.GDHealthUpgradeObjects2.length = 0;
gdjs.Boss_32FightCode.GDHealthUpgradeObjects3.length = 0;
gdjs.Boss_32FightCode.GDHealthUpgradeObjects4.length = 0;
gdjs.Boss_32FightCode.GDHealthUpgradeObjects5.length = 0;
gdjs.Boss_32FightCode.GDHealthUpgradeObjects6.length = 0;
gdjs.Boss_32FightCode.GDBossSpawnStarterObjects1.length = 0;
gdjs.Boss_32FightCode.GDBossSpawnStarterObjects2.length = 0;
gdjs.Boss_32FightCode.GDBossSpawnStarterObjects3.length = 0;
gdjs.Boss_32FightCode.GDBossSpawnStarterObjects4.length = 0;
gdjs.Boss_32FightCode.GDBossSpawnStarterObjects5.length = 0;
gdjs.Boss_32FightCode.GDBossSpawnStarterObjects6.length = 0;
gdjs.Boss_32FightCode.GDHealthPickUp2Objects1.length = 0;
gdjs.Boss_32FightCode.GDHealthPickUp2Objects2.length = 0;
gdjs.Boss_32FightCode.GDHealthPickUp2Objects3.length = 0;
gdjs.Boss_32FightCode.GDHealthPickUp2Objects4.length = 0;
gdjs.Boss_32FightCode.GDHealthPickUp2Objects5.length = 0;
gdjs.Boss_32FightCode.GDHealthPickUp2Objects6.length = 0;
gdjs.Boss_32FightCode.GDPlayerBoundaryObjects1.length = 0;
gdjs.Boss_32FightCode.GDPlayerBoundaryObjects2.length = 0;
gdjs.Boss_32FightCode.GDPlayerBoundaryObjects3.length = 0;
gdjs.Boss_32FightCode.GDPlayerBoundaryObjects4.length = 0;
gdjs.Boss_32FightCode.GDPlayerBoundaryObjects5.length = 0;
gdjs.Boss_32FightCode.GDPlayerBoundaryObjects6.length = 0;
gdjs.Boss_32FightCode.GDBossFightBoundaryObjects1.length = 0;
gdjs.Boss_32FightCode.GDBossFightBoundaryObjects2.length = 0;
gdjs.Boss_32FightCode.GDBossFightBoundaryObjects3.length = 0;
gdjs.Boss_32FightCode.GDBossFightBoundaryObjects4.length = 0;
gdjs.Boss_32FightCode.GDBossFightBoundaryObjects5.length = 0;
gdjs.Boss_32FightCode.GDBossFightBoundaryObjects6.length = 0;
gdjs.Boss_32FightCode.GDArrow2Objects1.length = 0;
gdjs.Boss_32FightCode.GDArrow2Objects2.length = 0;
gdjs.Boss_32FightCode.GDArrow2Objects3.length = 0;
gdjs.Boss_32FightCode.GDArrow2Objects4.length = 0;
gdjs.Boss_32FightCode.GDArrow2Objects5.length = 0;
gdjs.Boss_32FightCode.GDArrow2Objects6.length = 0;
gdjs.Boss_32FightCode.GDSpeedPowerUpObjects1.length = 0;
gdjs.Boss_32FightCode.GDSpeedPowerUpObjects2.length = 0;
gdjs.Boss_32FightCode.GDSpeedPowerUpObjects3.length = 0;
gdjs.Boss_32FightCode.GDSpeedPowerUpObjects4.length = 0;
gdjs.Boss_32FightCode.GDSpeedPowerUpObjects5.length = 0;
gdjs.Boss_32FightCode.GDSpeedPowerUpObjects6.length = 0;
gdjs.Boss_32FightCode.GDWooding_9595building2Objects1.length = 0;
gdjs.Boss_32FightCode.GDWooding_9595building2Objects2.length = 0;
gdjs.Boss_32FightCode.GDWooding_9595building2Objects3.length = 0;
gdjs.Boss_32FightCode.GDWooding_9595building2Objects4.length = 0;
gdjs.Boss_32FightCode.GDWooding_9595building2Objects5.length = 0;
gdjs.Boss_32FightCode.GDWooding_9595building2Objects6.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint2Objects1.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint2Objects2.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint2Objects3.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint2Objects4.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint2Objects5.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint2Objects6.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint3Objects1.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint3Objects2.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint3Objects3.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint3Objects4.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint3Objects5.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint3Objects6.length = 0;
gdjs.Boss_32FightCode.GDPanelResartObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelResartObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelResartObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelResartObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelResartObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelResartObjects6.length = 0;
gdjs.Boss_32FightCode.GDPanelObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelObjects6.length = 0;
gdjs.Boss_32FightCode.GDBackObjects1.length = 0;
gdjs.Boss_32FightCode.GDBackObjects2.length = 0;
gdjs.Boss_32FightCode.GDBackObjects3.length = 0;
gdjs.Boss_32FightCode.GDBackObjects4.length = 0;
gdjs.Boss_32FightCode.GDBackObjects5.length = 0;
gdjs.Boss_32FightCode.GDBackObjects6.length = 0;
gdjs.Boss_32FightCode.GDPlayObjects1.length = 0;
gdjs.Boss_32FightCode.GDPlayObjects2.length = 0;
gdjs.Boss_32FightCode.GDPlayObjects3.length = 0;
gdjs.Boss_32FightCode.GDPlayObjects4.length = 0;
gdjs.Boss_32FightCode.GDPlayObjects5.length = 0;
gdjs.Boss_32FightCode.GDPlayObjects6.length = 0;
gdjs.Boss_32FightCode.GDSoundONObjects1.length = 0;
gdjs.Boss_32FightCode.GDSoundONObjects2.length = 0;
gdjs.Boss_32FightCode.GDSoundONObjects3.length = 0;
gdjs.Boss_32FightCode.GDSoundONObjects4.length = 0;
gdjs.Boss_32FightCode.GDSoundONObjects5.length = 0;
gdjs.Boss_32FightCode.GDSoundONObjects6.length = 0;
gdjs.Boss_32FightCode.GDSoundOffObjects1.length = 0;
gdjs.Boss_32FightCode.GDSoundOffObjects2.length = 0;
gdjs.Boss_32FightCode.GDSoundOffObjects3.length = 0;
gdjs.Boss_32FightCode.GDSoundOffObjects4.length = 0;
gdjs.Boss_32FightCode.GDSoundOffObjects5.length = 0;
gdjs.Boss_32FightCode.GDSoundOffObjects6.length = 0;
gdjs.Boss_32FightCode.GDHomeObjects1.length = 0;
gdjs.Boss_32FightCode.GDHomeObjects2.length = 0;
gdjs.Boss_32FightCode.GDHomeObjects3.length = 0;
gdjs.Boss_32FightCode.GDHomeObjects4.length = 0;
gdjs.Boss_32FightCode.GDHomeObjects5.length = 0;
gdjs.Boss_32FightCode.GDHomeObjects6.length = 0;
gdjs.Boss_32FightCode.GDQuitObjects1.length = 0;
gdjs.Boss_32FightCode.GDQuitObjects2.length = 0;
gdjs.Boss_32FightCode.GDQuitObjects3.length = 0;
gdjs.Boss_32FightCode.GDQuitObjects4.length = 0;
gdjs.Boss_32FightCode.GDQuitObjects5.length = 0;
gdjs.Boss_32FightCode.GDQuitObjects6.length = 0;
gdjs.Boss_32FightCode.GDPanelHomeObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelHomeObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelHomeObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelHomeObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelHomeObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelHomeObjects6.length = 0;
gdjs.Boss_32FightCode.GDPanelPlayObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelPlayObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelPlayObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelPlayObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelPlayObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelPlayObjects6.length = 0;
gdjs.Boss_32FightCode.GDUICornerObjects1.length = 0;
gdjs.Boss_32FightCode.GDUICornerObjects2.length = 0;
gdjs.Boss_32FightCode.GDUICornerObjects3.length = 0;
gdjs.Boss_32FightCode.GDUICornerObjects4.length = 0;
gdjs.Boss_32FightCode.GDUICornerObjects5.length = 0;
gdjs.Boss_32FightCode.GDUICornerObjects6.length = 0;
gdjs.Boss_32FightCode.GDSettingsObjects1.length = 0;
gdjs.Boss_32FightCode.GDSettingsObjects2.length = 0;
gdjs.Boss_32FightCode.GDSettingsObjects3.length = 0;
gdjs.Boss_32FightCode.GDSettingsObjects4.length = 0;
gdjs.Boss_32FightCode.GDSettingsObjects5.length = 0;
gdjs.Boss_32FightCode.GDSettingsObjects6.length = 0;
gdjs.Boss_32FightCode.GDHeaderObjects1.length = 0;
gdjs.Boss_32FightCode.GDHeaderObjects2.length = 0;
gdjs.Boss_32FightCode.GDHeaderObjects3.length = 0;
gdjs.Boss_32FightCode.GDHeaderObjects4.length = 0;
gdjs.Boss_32FightCode.GDHeaderObjects5.length = 0;
gdjs.Boss_32FightCode.GDHeaderObjects6.length = 0;
gdjs.Boss_32FightCode.GDPanelLevelsObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelLevelsObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelLevelsObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelLevelsObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelLevelsObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelLevelsObjects6.length = 0;
gdjs.Boss_32FightCode.GDLevelsObjects1.length = 0;
gdjs.Boss_32FightCode.GDLevelsObjects2.length = 0;
gdjs.Boss_32FightCode.GDLevelsObjects3.length = 0;
gdjs.Boss_32FightCode.GDLevelsObjects4.length = 0;
gdjs.Boss_32FightCode.GDLevelsObjects5.length = 0;
gdjs.Boss_32FightCode.GDLevelsObjects6.length = 0;
gdjs.Boss_32FightCode.GDLevelCompletedObjects1.length = 0;
gdjs.Boss_32FightCode.GDLevelCompletedObjects2.length = 0;
gdjs.Boss_32FightCode.GDLevelCompletedObjects3.length = 0;
gdjs.Boss_32FightCode.GDLevelCompletedObjects4.length = 0;
gdjs.Boss_32FightCode.GDLevelCompletedObjects5.length = 0;
gdjs.Boss_32FightCode.GDLevelCompletedObjects6.length = 0;
gdjs.Boss_32FightCode.GDGameOverObjects1.length = 0;
gdjs.Boss_32FightCode.GDGameOverObjects2.length = 0;
gdjs.Boss_32FightCode.GDGameOverObjects3.length = 0;
gdjs.Boss_32FightCode.GDGameOverObjects4.length = 0;
gdjs.Boss_32FightCode.GDGameOverObjects5.length = 0;
gdjs.Boss_32FightCode.GDGameOverObjects6.length = 0;
gdjs.Boss_32FightCode.GDRestartObjects1.length = 0;
gdjs.Boss_32FightCode.GDRestartObjects2.length = 0;
gdjs.Boss_32FightCode.GDRestartObjects3.length = 0;
gdjs.Boss_32FightCode.GDRestartObjects4.length = 0;
gdjs.Boss_32FightCode.GDRestartObjects5.length = 0;
gdjs.Boss_32FightCode.GDRestartObjects6.length = 0;
gdjs.Boss_32FightCode.GDShootingTypePanelObjects1.length = 0;
gdjs.Boss_32FightCode.GDShootingTypePanelObjects2.length = 0;
gdjs.Boss_32FightCode.GDShootingTypePanelObjects3.length = 0;
gdjs.Boss_32FightCode.GDShootingTypePanelObjects4.length = 0;
gdjs.Boss_32FightCode.GDShootingTypePanelObjects5.length = 0;
gdjs.Boss_32FightCode.GDShootingTypePanelObjects6.length = 0;
gdjs.Boss_32FightCode.GDPanelCursorAimingObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelCursorAimingObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelCursorAimingObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelCursorAimingObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelCursorAimingObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelCursorAimingObjects6.length = 0;
gdjs.Boss_32FightCode.GDPanelEightDirectionAimingObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelEightDirectionAimingObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelEightDirectionAimingObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelEightDirectionAimingObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelEightDirectionAimingObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelEightDirectionAimingObjects6.length = 0;
gdjs.Boss_32FightCode.GDCursorAimingObjects1.length = 0;
gdjs.Boss_32FightCode.GDCursorAimingObjects2.length = 0;
gdjs.Boss_32FightCode.GDCursorAimingObjects3.length = 0;
gdjs.Boss_32FightCode.GDCursorAimingObjects4.length = 0;
gdjs.Boss_32FightCode.GDCursorAimingObjects5.length = 0;
gdjs.Boss_32FightCode.GDCursorAimingObjects6.length = 0;
gdjs.Boss_32FightCode.GDEightDirectionAimingObjects1.length = 0;
gdjs.Boss_32FightCode.GDEightDirectionAimingObjects2.length = 0;
gdjs.Boss_32FightCode.GDEightDirectionAimingObjects3.length = 0;
gdjs.Boss_32FightCode.GDEightDirectionAimingObjects4.length = 0;
gdjs.Boss_32FightCode.GDEightDirectionAimingObjects5.length = 0;
gdjs.Boss_32FightCode.GDEightDirectionAimingObjects6.length = 0;
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1.length = 0;
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length = 0;
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length = 0;
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4.length = 0;
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5.length = 0;
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects6.length = 0;
gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects1.length = 0;
gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects2.length = 0;
gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3.length = 0;
gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects4.length = 0;
gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects5.length = 0;
gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects6.length = 0;
gdjs.Boss_32FightCode.GDPauseObjects1.length = 0;
gdjs.Boss_32FightCode.GDPauseObjects2.length = 0;
gdjs.Boss_32FightCode.GDPauseObjects3.length = 0;
gdjs.Boss_32FightCode.GDPauseObjects4.length = 0;
gdjs.Boss_32FightCode.GDPauseObjects5.length = 0;
gdjs.Boss_32FightCode.GDPauseObjects6.length = 0;
gdjs.Boss_32FightCode.GDPanelResultsObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelResultsObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelResultsObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelResultsObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelResultsObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelResultsObjects6.length = 0;
gdjs.Boss_32FightCode.GDPanelTimeObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelTimeObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelTimeObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelTimeObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelTimeObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelTimeObjects6.length = 0;
gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects6.length = 0;
gdjs.Boss_32FightCode.GDPanelDamageTakenObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelDamageTakenObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelDamageTakenObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelDamageTakenObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelDamageTakenObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelDamageTakenObjects6.length = 0;
gdjs.Boss_32FightCode.GDResultsObjects1.length = 0;
gdjs.Boss_32FightCode.GDResultsObjects2.length = 0;
gdjs.Boss_32FightCode.GDResultsObjects3.length = 0;
gdjs.Boss_32FightCode.GDResultsObjects4.length = 0;
gdjs.Boss_32FightCode.GDResultsObjects5.length = 0;
gdjs.Boss_32FightCode.GDResultsObjects6.length = 0;
gdjs.Boss_32FightCode.GDTimeObjects1.length = 0;
gdjs.Boss_32FightCode.GDTimeObjects2.length = 0;
gdjs.Boss_32FightCode.GDTimeObjects3.length = 0;
gdjs.Boss_32FightCode.GDTimeObjects4.length = 0;
gdjs.Boss_32FightCode.GDTimeObjects5.length = 0;
gdjs.Boss_32FightCode.GDTimeObjects6.length = 0;
gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects1.length = 0;
gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects2.length = 0;
gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects3.length = 0;
gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects4.length = 0;
gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects5.length = 0;
gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects6.length = 0;
gdjs.Boss_32FightCode.GDAttempsObjects1.length = 0;
gdjs.Boss_32FightCode.GDAttempsObjects2.length = 0;
gdjs.Boss_32FightCode.GDAttempsObjects3.length = 0;
gdjs.Boss_32FightCode.GDAttempsObjects4.length = 0;
gdjs.Boss_32FightCode.GDAttempsObjects5.length = 0;
gdjs.Boss_32FightCode.GDAttempsObjects6.length = 0;
gdjs.Boss_32FightCode.GDDamage_9595TakenObjects1.length = 0;
gdjs.Boss_32FightCode.GDDamage_9595TakenObjects2.length = 0;
gdjs.Boss_32FightCode.GDDamage_9595TakenObjects3.length = 0;
gdjs.Boss_32FightCode.GDDamage_9595TakenObjects4.length = 0;
gdjs.Boss_32FightCode.GDDamage_9595TakenObjects5.length = 0;
gdjs.Boss_32FightCode.GDDamage_9595TakenObjects6.length = 0;
gdjs.Boss_32FightCode.GDHeader2Objects1.length = 0;
gdjs.Boss_32FightCode.GDHeader2Objects2.length = 0;
gdjs.Boss_32FightCode.GDHeader2Objects3.length = 0;
gdjs.Boss_32FightCode.GDHeader2Objects4.length = 0;
gdjs.Boss_32FightCode.GDHeader2Objects5.length = 0;
gdjs.Boss_32FightCode.GDHeader2Objects6.length = 0;
gdjs.Boss_32FightCode.GDPanelNextLevelObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelNextLevelObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelNextLevelObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelNextLevelObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelNextLevelObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelNextLevelObjects6.length = 0;
gdjs.Boss_32FightCode.GDPlay2Objects1.length = 0;
gdjs.Boss_32FightCode.GDPlay2Objects2.length = 0;
gdjs.Boss_32FightCode.GDPlay2Objects3.length = 0;
gdjs.Boss_32FightCode.GDPlay2Objects4.length = 0;
gdjs.Boss_32FightCode.GDPlay2Objects5.length = 0;
gdjs.Boss_32FightCode.GDPlay2Objects6.length = 0;
gdjs.Boss_32FightCode.GDHome2Objects1.length = 0;
gdjs.Boss_32FightCode.GDHome2Objects2.length = 0;
gdjs.Boss_32FightCode.GDHome2Objects3.length = 0;
gdjs.Boss_32FightCode.GDHome2Objects4.length = 0;
gdjs.Boss_32FightCode.GDHome2Objects5.length = 0;
gdjs.Boss_32FightCode.GDHome2Objects6.length = 0;
gdjs.Boss_32FightCode.GDArrowObjects1.length = 0;
gdjs.Boss_32FightCode.GDArrowObjects2.length = 0;
gdjs.Boss_32FightCode.GDArrowObjects3.length = 0;
gdjs.Boss_32FightCode.GDArrowObjects4.length = 0;
gdjs.Boss_32FightCode.GDArrowObjects5.length = 0;
gdjs.Boss_32FightCode.GDArrowObjects6.length = 0;
gdjs.Boss_32FightCode.GDPauseButtonObjects1.length = 0;
gdjs.Boss_32FightCode.GDPauseButtonObjects2.length = 0;
gdjs.Boss_32FightCode.GDPauseButtonObjects3.length = 0;
gdjs.Boss_32FightCode.GDPauseButtonObjects4.length = 0;
gdjs.Boss_32FightCode.GDPauseButtonObjects5.length = 0;
gdjs.Boss_32FightCode.GDPauseButtonObjects6.length = 0;
gdjs.Boss_32FightCode.GDRestartButtonObjects1.length = 0;
gdjs.Boss_32FightCode.GDRestartButtonObjects2.length = 0;
gdjs.Boss_32FightCode.GDRestartButtonObjects3.length = 0;
gdjs.Boss_32FightCode.GDRestartButtonObjects4.length = 0;
gdjs.Boss_32FightCode.GDRestartButtonObjects5.length = 0;
gdjs.Boss_32FightCode.GDRestartButtonObjects6.length = 0;
gdjs.Boss_32FightCode.GDResumeButtonObjects1.length = 0;
gdjs.Boss_32FightCode.GDResumeButtonObjects2.length = 0;
gdjs.Boss_32FightCode.GDResumeButtonObjects3.length = 0;
gdjs.Boss_32FightCode.GDResumeButtonObjects4.length = 0;
gdjs.Boss_32FightCode.GDResumeButtonObjects5.length = 0;
gdjs.Boss_32FightCode.GDResumeButtonObjects6.length = 0;
gdjs.Boss_32FightCode.GDPausedTitleObjects1.length = 0;
gdjs.Boss_32FightCode.GDPausedTitleObjects2.length = 0;
gdjs.Boss_32FightCode.GDPausedTitleObjects3.length = 0;
gdjs.Boss_32FightCode.GDPausedTitleObjects4.length = 0;
gdjs.Boss_32FightCode.GDPausedTitleObjects5.length = 0;
gdjs.Boss_32FightCode.GDPausedTitleObjects6.length = 0;
gdjs.Boss_32FightCode.GDTutorialButtonObjects1.length = 0;
gdjs.Boss_32FightCode.GDTutorialButtonObjects2.length = 0;
gdjs.Boss_32FightCode.GDTutorialButtonObjects3.length = 0;
gdjs.Boss_32FightCode.GDTutorialButtonObjects4.length = 0;
gdjs.Boss_32FightCode.GDTutorialButtonObjects5.length = 0;
gdjs.Boss_32FightCode.GDTutorialButtonObjects6.length = 0;
gdjs.Boss_32FightCode.GDTutorialBackButtonObjects1.length = 0;
gdjs.Boss_32FightCode.GDTutorialBackButtonObjects2.length = 0;
gdjs.Boss_32FightCode.GDTutorialBackButtonObjects3.length = 0;
gdjs.Boss_32FightCode.GDTutorialBackButtonObjects4.length = 0;
gdjs.Boss_32FightCode.GDTutorialBackButtonObjects5.length = 0;
gdjs.Boss_32FightCode.GDTutorialBackButtonObjects6.length = 0;
gdjs.Boss_32FightCode.GDTutorialTitleObjects1.length = 0;
gdjs.Boss_32FightCode.GDTutorialTitleObjects2.length = 0;
gdjs.Boss_32FightCode.GDTutorialTitleObjects3.length = 0;
gdjs.Boss_32FightCode.GDTutorialTitleObjects4.length = 0;
gdjs.Boss_32FightCode.GDTutorialTitleObjects5.length = 0;
gdjs.Boss_32FightCode.GDTutorialTitleObjects6.length = 0;
gdjs.Boss_32FightCode.GDTutorialTextObjects1.length = 0;
gdjs.Boss_32FightCode.GDTutorialTextObjects2.length = 0;
gdjs.Boss_32FightCode.GDTutorialTextObjects3.length = 0;
gdjs.Boss_32FightCode.GDTutorialTextObjects4.length = 0;
gdjs.Boss_32FightCode.GDTutorialTextObjects5.length = 0;
gdjs.Boss_32FightCode.GDTutorialTextObjects6.length = 0;
gdjs.Boss_32FightCode.GDTutorialPanelObjects1.length = 0;
gdjs.Boss_32FightCode.GDTutorialPanelObjects2.length = 0;
gdjs.Boss_32FightCode.GDTutorialPanelObjects3.length = 0;
gdjs.Boss_32FightCode.GDTutorialPanelObjects4.length = 0;
gdjs.Boss_32FightCode.GDTutorialPanelObjects5.length = 0;
gdjs.Boss_32FightCode.GDTutorialPanelObjects6.length = 0;
gdjs.Boss_32FightCode.GDLogoObjects1.length = 0;
gdjs.Boss_32FightCode.GDLogoObjects2.length = 0;
gdjs.Boss_32FightCode.GDLogoObjects3.length = 0;
gdjs.Boss_32FightCode.GDLogoObjects4.length = 0;
gdjs.Boss_32FightCode.GDLogoObjects5.length = 0;
gdjs.Boss_32FightCode.GDLogoObjects6.length = 0;
gdjs.Boss_32FightCode.GDTextOnlyLogoObjects1.length = 0;
gdjs.Boss_32FightCode.GDTextOnlyLogoObjects2.length = 0;
gdjs.Boss_32FightCode.GDTextOnlyLogoObjects3.length = 0;
gdjs.Boss_32FightCode.GDTextOnlyLogoObjects4.length = 0;
gdjs.Boss_32FightCode.GDTextOnlyLogoObjects5.length = 0;
gdjs.Boss_32FightCode.GDTextOnlyLogoObjects6.length = 0;

gdjs.Boss_32FightCode.eventsList46(runtimeScene);
gdjs.Boss_32FightCode.GDShellObjects1.length = 0;
gdjs.Boss_32FightCode.GDShellObjects2.length = 0;
gdjs.Boss_32FightCode.GDShellObjects3.length = 0;
gdjs.Boss_32FightCode.GDShellObjects4.length = 0;
gdjs.Boss_32FightCode.GDShellObjects5.length = 0;
gdjs.Boss_32FightCode.GDShellObjects6.length = 0;
gdjs.Boss_32FightCode.GDMaintilemapObjects1.length = 0;
gdjs.Boss_32FightCode.GDMaintilemapObjects2.length = 0;
gdjs.Boss_32FightCode.GDMaintilemapObjects3.length = 0;
gdjs.Boss_32FightCode.GDMaintilemapObjects4.length = 0;
gdjs.Boss_32FightCode.GDMaintilemapObjects5.length = 0;
gdjs.Boss_32FightCode.GDMaintilemapObjects6.length = 0;
gdjs.Boss_32FightCode.GDTree1Objects1.length = 0;
gdjs.Boss_32FightCode.GDTree1Objects2.length = 0;
gdjs.Boss_32FightCode.GDTree1Objects3.length = 0;
gdjs.Boss_32FightCode.GDTree1Objects4.length = 0;
gdjs.Boss_32FightCode.GDTree1Objects5.length = 0;
gdjs.Boss_32FightCode.GDTree1Objects6.length = 0;
gdjs.Boss_32FightCode.GDTree1_9595colour2Objects1.length = 0;
gdjs.Boss_32FightCode.GDTree1_9595colour2Objects2.length = 0;
gdjs.Boss_32FightCode.GDTree1_9595colour2Objects3.length = 0;
gdjs.Boss_32FightCode.GDTree1_9595colour2Objects4.length = 0;
gdjs.Boss_32FightCode.GDTree1_9595colour2Objects5.length = 0;
gdjs.Boss_32FightCode.GDTree1_9595colour2Objects6.length = 0;
gdjs.Boss_32FightCode.GDTree2Objects1.length = 0;
gdjs.Boss_32FightCode.GDTree2Objects2.length = 0;
gdjs.Boss_32FightCode.GDTree2Objects3.length = 0;
gdjs.Boss_32FightCode.GDTree2Objects4.length = 0;
gdjs.Boss_32FightCode.GDTree2Objects5.length = 0;
gdjs.Boss_32FightCode.GDTree2Objects6.length = 0;
gdjs.Boss_32FightCode.GDTree2_9595small_9595colour2Objects1.length = 0;
gdjs.Boss_32FightCode.GDTree2_9595small_9595colour2Objects2.length = 0;
gdjs.Boss_32FightCode.GDTree2_9595small_9595colour2Objects3.length = 0;
gdjs.Boss_32FightCode.GDTree2_9595small_9595colour2Objects4.length = 0;
gdjs.Boss_32FightCode.GDTree2_9595small_9595colour2Objects5.length = 0;
gdjs.Boss_32FightCode.GDTree2_9595small_9595colour2Objects6.length = 0;
gdjs.Boss_32FightCode.GDRock1Objects1.length = 0;
gdjs.Boss_32FightCode.GDRock1Objects2.length = 0;
gdjs.Boss_32FightCode.GDRock1Objects3.length = 0;
gdjs.Boss_32FightCode.GDRock1Objects4.length = 0;
gdjs.Boss_32FightCode.GDRock1Objects5.length = 0;
gdjs.Boss_32FightCode.GDRock1Objects6.length = 0;
gdjs.Boss_32FightCode.GDRock2Objects1.length = 0;
gdjs.Boss_32FightCode.GDRock2Objects2.length = 0;
gdjs.Boss_32FightCode.GDRock2Objects3.length = 0;
gdjs.Boss_32FightCode.GDRock2Objects4.length = 0;
gdjs.Boss_32FightCode.GDRock2Objects5.length = 0;
gdjs.Boss_32FightCode.GDRock2Objects6.length = 0;
gdjs.Boss_32FightCode.GDRock3Objects1.length = 0;
gdjs.Boss_32FightCode.GDRock3Objects2.length = 0;
gdjs.Boss_32FightCode.GDRock3Objects3.length = 0;
gdjs.Boss_32FightCode.GDRock3Objects4.length = 0;
gdjs.Boss_32FightCode.GDRock3Objects5.length = 0;
gdjs.Boss_32FightCode.GDRock3Objects6.length = 0;
gdjs.Boss_32FightCode.GDRock_9595colour2Objects1.length = 0;
gdjs.Boss_32FightCode.GDRock_9595colour2Objects2.length = 0;
gdjs.Boss_32FightCode.GDRock_9595colour2Objects3.length = 0;
gdjs.Boss_32FightCode.GDRock_9595colour2Objects4.length = 0;
gdjs.Boss_32FightCode.GDRock_9595colour2Objects5.length = 0;
gdjs.Boss_32FightCode.GDRock_9595colour2Objects6.length = 0;
gdjs.Boss_32FightCode.GDTree2_9595colour2Objects1.length = 0;
gdjs.Boss_32FightCode.GDTree2_9595colour2Objects2.length = 0;
gdjs.Boss_32FightCode.GDTree2_9595colour2Objects3.length = 0;
gdjs.Boss_32FightCode.GDTree2_9595colour2Objects4.length = 0;
gdjs.Boss_32FightCode.GDTree2_9595colour2Objects5.length = 0;
gdjs.Boss_32FightCode.GDTree2_9595colour2Objects6.length = 0;
gdjs.Boss_32FightCode.GDTentObjects1.length = 0;
gdjs.Boss_32FightCode.GDTentObjects2.length = 0;
gdjs.Boss_32FightCode.GDTentObjects3.length = 0;
gdjs.Boss_32FightCode.GDTentObjects4.length = 0;
gdjs.Boss_32FightCode.GDTentObjects5.length = 0;
gdjs.Boss_32FightCode.GDTentObjects6.length = 0;
gdjs.Boss_32FightCode.GDBuilding1Objects1.length = 0;
gdjs.Boss_32FightCode.GDBuilding1Objects2.length = 0;
gdjs.Boss_32FightCode.GDBuilding1Objects3.length = 0;
gdjs.Boss_32FightCode.GDBuilding1Objects4.length = 0;
gdjs.Boss_32FightCode.GDBuilding1Objects5.length = 0;
gdjs.Boss_32FightCode.GDBuilding1Objects6.length = 0;
gdjs.Boss_32FightCode.GDBuilding2Objects1.length = 0;
gdjs.Boss_32FightCode.GDBuilding2Objects2.length = 0;
gdjs.Boss_32FightCode.GDBuilding2Objects3.length = 0;
gdjs.Boss_32FightCode.GDBuilding2Objects4.length = 0;
gdjs.Boss_32FightCode.GDBuilding2Objects5.length = 0;
gdjs.Boss_32FightCode.GDBuilding2Objects6.length = 0;
gdjs.Boss_32FightCode.GDTent2Objects1.length = 0;
gdjs.Boss_32FightCode.GDTent2Objects2.length = 0;
gdjs.Boss_32FightCode.GDTent2Objects3.length = 0;
gdjs.Boss_32FightCode.GDTent2Objects4.length = 0;
gdjs.Boss_32FightCode.GDTent2Objects5.length = 0;
gdjs.Boss_32FightCode.GDTent2Objects6.length = 0;
gdjs.Boss_32FightCode.GDTent3Objects1.length = 0;
gdjs.Boss_32FightCode.GDTent3Objects2.length = 0;
gdjs.Boss_32FightCode.GDTent3Objects3.length = 0;
gdjs.Boss_32FightCode.GDTent3Objects4.length = 0;
gdjs.Boss_32FightCode.GDTent3Objects5.length = 0;
gdjs.Boss_32FightCode.GDTent3Objects6.length = 0;
gdjs.Boss_32FightCode.GDFortifications1Objects1.length = 0;
gdjs.Boss_32FightCode.GDFortifications1Objects2.length = 0;
gdjs.Boss_32FightCode.GDFortifications1Objects3.length = 0;
gdjs.Boss_32FightCode.GDFortifications1Objects4.length = 0;
gdjs.Boss_32FightCode.GDFortifications1Objects5.length = 0;
gdjs.Boss_32FightCode.GDFortifications1Objects6.length = 0;
gdjs.Boss_32FightCode.GDForifications_95952Objects1.length = 0;
gdjs.Boss_32FightCode.GDForifications_95952Objects2.length = 0;
gdjs.Boss_32FightCode.GDForifications_95952Objects3.length = 0;
gdjs.Boss_32FightCode.GDForifications_95952Objects4.length = 0;
gdjs.Boss_32FightCode.GDForifications_95952Objects5.length = 0;
gdjs.Boss_32FightCode.GDForifications_95952Objects6.length = 0;
gdjs.Boss_32FightCode.GDForifications1_9595circleObjects1.length = 0;
gdjs.Boss_32FightCode.GDForifications1_9595circleObjects2.length = 0;
gdjs.Boss_32FightCode.GDForifications1_9595circleObjects3.length = 0;
gdjs.Boss_32FightCode.GDForifications1_9595circleObjects4.length = 0;
gdjs.Boss_32FightCode.GDForifications1_9595circleObjects5.length = 0;
gdjs.Boss_32FightCode.GDForifications1_9595circleObjects6.length = 0;
gdjs.Boss_32FightCode.GDWooding_9595buildingObjects1.length = 0;
gdjs.Boss_32FightCode.GDWooding_9595buildingObjects2.length = 0;
gdjs.Boss_32FightCode.GDWooding_9595buildingObjects3.length = 0;
gdjs.Boss_32FightCode.GDWooding_9595buildingObjects4.length = 0;
gdjs.Boss_32FightCode.GDWooding_9595buildingObjects5.length = 0;
gdjs.Boss_32FightCode.GDWooding_9595buildingObjects6.length = 0;
gdjs.Boss_32FightCode.GDWatchtowerObjects1.length = 0;
gdjs.Boss_32FightCode.GDWatchtowerObjects2.length = 0;
gdjs.Boss_32FightCode.GDWatchtowerObjects3.length = 0;
gdjs.Boss_32FightCode.GDWatchtowerObjects4.length = 0;
gdjs.Boss_32FightCode.GDWatchtowerObjects5.length = 0;
gdjs.Boss_32FightCode.GDWatchtowerObjects6.length = 0;
gdjs.Boss_32FightCode.GDBox1Objects1.length = 0;
gdjs.Boss_32FightCode.GDBox1Objects2.length = 0;
gdjs.Boss_32FightCode.GDBox1Objects3.length = 0;
gdjs.Boss_32FightCode.GDBox1Objects4.length = 0;
gdjs.Boss_32FightCode.GDBox1Objects5.length = 0;
gdjs.Boss_32FightCode.GDBox1Objects6.length = 0;
gdjs.Boss_32FightCode.GDGeneratorObjects1.length = 0;
gdjs.Boss_32FightCode.GDGeneratorObjects2.length = 0;
gdjs.Boss_32FightCode.GDGeneratorObjects3.length = 0;
gdjs.Boss_32FightCode.GDGeneratorObjects4.length = 0;
gdjs.Boss_32FightCode.GDGeneratorObjects5.length = 0;
gdjs.Boss_32FightCode.GDGeneratorObjects6.length = 0;
gdjs.Boss_32FightCode.GDBuilding_9595HilicoperpadObjects1.length = 0;
gdjs.Boss_32FightCode.GDBuilding_9595HilicoperpadObjects2.length = 0;
gdjs.Boss_32FightCode.GDBuilding_9595HilicoperpadObjects3.length = 0;
gdjs.Boss_32FightCode.GDBuilding_9595HilicoperpadObjects4.length = 0;
gdjs.Boss_32FightCode.GDBuilding_9595HilicoperpadObjects5.length = 0;
gdjs.Boss_32FightCode.GDBuilding_9595HilicoperpadObjects6.length = 0;
gdjs.Boss_32FightCode.GDDestroyed_9595buldingsObjects1.length = 0;
gdjs.Boss_32FightCode.GDDestroyed_9595buldingsObjects2.length = 0;
gdjs.Boss_32FightCode.GDDestroyed_9595buldingsObjects3.length = 0;
gdjs.Boss_32FightCode.GDDestroyed_9595buldingsObjects4.length = 0;
gdjs.Boss_32FightCode.GDDestroyed_9595buldingsObjects5.length = 0;
gdjs.Boss_32FightCode.GDDestroyed_9595buldingsObjects6.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects1.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects2.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects3.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects4.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects5.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595bodyObjects6.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects1.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects2.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects3.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects4.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects5.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595tank_9595turretObjects6.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects1.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects2.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects3.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects4.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects5.length = 0;
gdjs.Boss_32FightCode.GDEnemy_9595spawnerObjects6.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint1Objects1.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint1Objects2.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint1Objects3.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint1Objects4.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint1Objects5.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint1Objects6.length = 0;
gdjs.Boss_32FightCode.GDUpMarkerObjects1.length = 0;
gdjs.Boss_32FightCode.GDUpMarkerObjects2.length = 0;
gdjs.Boss_32FightCode.GDUpMarkerObjects3.length = 0;
gdjs.Boss_32FightCode.GDUpMarkerObjects4.length = 0;
gdjs.Boss_32FightCode.GDUpMarkerObjects5.length = 0;
gdjs.Boss_32FightCode.GDUpMarkerObjects6.length = 0;
gdjs.Boss_32FightCode.GDDownMarkerObjects1.length = 0;
gdjs.Boss_32FightCode.GDDownMarkerObjects2.length = 0;
gdjs.Boss_32FightCode.GDDownMarkerObjects3.length = 0;
gdjs.Boss_32FightCode.GDDownMarkerObjects4.length = 0;
gdjs.Boss_32FightCode.GDDownMarkerObjects5.length = 0;
gdjs.Boss_32FightCode.GDDownMarkerObjects6.length = 0;
gdjs.Boss_32FightCode.GDEnemySpawnCheckPointObjects1.length = 0;
gdjs.Boss_32FightCode.GDEnemySpawnCheckPointObjects2.length = 0;
gdjs.Boss_32FightCode.GDEnemySpawnCheckPointObjects3.length = 0;
gdjs.Boss_32FightCode.GDEnemySpawnCheckPointObjects4.length = 0;
gdjs.Boss_32FightCode.GDEnemySpawnCheckPointObjects5.length = 0;
gdjs.Boss_32FightCode.GDEnemySpawnCheckPointObjects6.length = 0;
gdjs.Boss_32FightCode.GDExplosionObjects1.length = 0;
gdjs.Boss_32FightCode.GDExplosionObjects2.length = 0;
gdjs.Boss_32FightCode.GDExplosionObjects3.length = 0;
gdjs.Boss_32FightCode.GDExplosionObjects4.length = 0;
gdjs.Boss_32FightCode.GDExplosionObjects5.length = 0;
gdjs.Boss_32FightCode.GDExplosionObjects6.length = 0;
gdjs.Boss_32FightCode.GDExplosion2Objects1.length = 0;
gdjs.Boss_32FightCode.GDExplosion2Objects2.length = 0;
gdjs.Boss_32FightCode.GDExplosion2Objects3.length = 0;
gdjs.Boss_32FightCode.GDExplosion2Objects4.length = 0;
gdjs.Boss_32FightCode.GDExplosion2Objects5.length = 0;
gdjs.Boss_32FightCode.GDExplosion2Objects6.length = 0;
gdjs.Boss_32FightCode.GDExplosion3Objects1.length = 0;
gdjs.Boss_32FightCode.GDExplosion3Objects2.length = 0;
gdjs.Boss_32FightCode.GDExplosion3Objects3.length = 0;
gdjs.Boss_32FightCode.GDExplosion3Objects4.length = 0;
gdjs.Boss_32FightCode.GDExplosion3Objects5.length = 0;
gdjs.Boss_32FightCode.GDExplosion3Objects6.length = 0;
gdjs.Boss_32FightCode.GDExplosion4Objects1.length = 0;
gdjs.Boss_32FightCode.GDExplosion4Objects2.length = 0;
gdjs.Boss_32FightCode.GDExplosion4Objects3.length = 0;
gdjs.Boss_32FightCode.GDExplosion4Objects4.length = 0;
gdjs.Boss_32FightCode.GDExplosion4Objects5.length = 0;
gdjs.Boss_32FightCode.GDExplosion4Objects6.length = 0;
gdjs.Boss_32FightCode.GDWaterExplosionObjects1.length = 0;
gdjs.Boss_32FightCode.GDWaterExplosionObjects2.length = 0;
gdjs.Boss_32FightCode.GDWaterExplosionObjects3.length = 0;
gdjs.Boss_32FightCode.GDWaterExplosionObjects4.length = 0;
gdjs.Boss_32FightCode.GDWaterExplosionObjects5.length = 0;
gdjs.Boss_32FightCode.GDWaterExplosionObjects6.length = 0;
gdjs.Boss_32FightCode.GDExplosion5Objects1.length = 0;
gdjs.Boss_32FightCode.GDExplosion5Objects2.length = 0;
gdjs.Boss_32FightCode.GDExplosion5Objects3.length = 0;
gdjs.Boss_32FightCode.GDExplosion5Objects4.length = 0;
gdjs.Boss_32FightCode.GDExplosion5Objects5.length = 0;
gdjs.Boss_32FightCode.GDExplosion5Objects6.length = 0;
gdjs.Boss_32FightCode.GDPlayerHealthBarObjects1.length = 0;
gdjs.Boss_32FightCode.GDPlayerHealthBarObjects2.length = 0;
gdjs.Boss_32FightCode.GDPlayerHealthBarObjects3.length = 0;
gdjs.Boss_32FightCode.GDPlayerHealthBarObjects4.length = 0;
gdjs.Boss_32FightCode.GDPlayerHealthBarObjects5.length = 0;
gdjs.Boss_32FightCode.GDPlayerHealthBarObjects6.length = 0;
gdjs.Boss_32FightCode.GDEnemyHealthBarObjects1.length = 0;
gdjs.Boss_32FightCode.GDEnemyHealthBarObjects2.length = 0;
gdjs.Boss_32FightCode.GDEnemyHealthBarObjects3.length = 0;
gdjs.Boss_32FightCode.GDEnemyHealthBarObjects4.length = 0;
gdjs.Boss_32FightCode.GDEnemyHealthBarObjects5.length = 0;
gdjs.Boss_32FightCode.GDEnemyHealthBarObjects6.length = 0;
gdjs.Boss_32FightCode.GDBulletObjects1.length = 0;
gdjs.Boss_32FightCode.GDBulletObjects2.length = 0;
gdjs.Boss_32FightCode.GDBulletObjects3.length = 0;
gdjs.Boss_32FightCode.GDBulletObjects4.length = 0;
gdjs.Boss_32FightCode.GDBulletObjects5.length = 0;
gdjs.Boss_32FightCode.GDBulletObjects6.length = 0;
gdjs.Boss_32FightCode.GDBuilding5Objects1.length = 0;
gdjs.Boss_32FightCode.GDBuilding5Objects2.length = 0;
gdjs.Boss_32FightCode.GDBuilding5Objects3.length = 0;
gdjs.Boss_32FightCode.GDBuilding5Objects4.length = 0;
gdjs.Boss_32FightCode.GDBuilding5Objects5.length = 0;
gdjs.Boss_32FightCode.GDBuilding5Objects6.length = 0;
gdjs.Boss_32FightCode.GDMedCenterObjects1.length = 0;
gdjs.Boss_32FightCode.GDMedCenterObjects2.length = 0;
gdjs.Boss_32FightCode.GDMedCenterObjects3.length = 0;
gdjs.Boss_32FightCode.GDMedCenterObjects4.length = 0;
gdjs.Boss_32FightCode.GDMedCenterObjects5.length = 0;
gdjs.Boss_32FightCode.GDMedCenterObjects6.length = 0;
gdjs.Boss_32FightCode.GDLargeTentObjects1.length = 0;
gdjs.Boss_32FightCode.GDLargeTentObjects2.length = 0;
gdjs.Boss_32FightCode.GDLargeTentObjects3.length = 0;
gdjs.Boss_32FightCode.GDLargeTentObjects4.length = 0;
gdjs.Boss_32FightCode.GDLargeTentObjects5.length = 0;
gdjs.Boss_32FightCode.GDLargeTentObjects6.length = 0;
gdjs.Boss_32FightCode.GDCommandCenterObjects1.length = 0;
gdjs.Boss_32FightCode.GDCommandCenterObjects2.length = 0;
gdjs.Boss_32FightCode.GDCommandCenterObjects3.length = 0;
gdjs.Boss_32FightCode.GDCommandCenterObjects4.length = 0;
gdjs.Boss_32FightCode.GDCommandCenterObjects5.length = 0;
gdjs.Boss_32FightCode.GDCommandCenterObjects6.length = 0;
gdjs.Boss_32FightCode.GDAreYouSureObjects1.length = 0;
gdjs.Boss_32FightCode.GDAreYouSureObjects2.length = 0;
gdjs.Boss_32FightCode.GDAreYouSureObjects3.length = 0;
gdjs.Boss_32FightCode.GDAreYouSureObjects4.length = 0;
gdjs.Boss_32FightCode.GDAreYouSureObjects5.length = 0;
gdjs.Boss_32FightCode.GDAreYouSureObjects6.length = 0;
gdjs.Boss_32FightCode.GDPanelAreYouSureObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelAreYouSureObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelAreYouSureObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelAreYouSureObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelAreYouSureObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelAreYouSureObjects6.length = 0;
gdjs.Boss_32FightCode.GDPanelYesObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelYesObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelYesObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelYesObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelYesObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelYesObjects6.length = 0;
gdjs.Boss_32FightCode.GDAnswerYesObjects1.length = 0;
gdjs.Boss_32FightCode.GDAnswerYesObjects2.length = 0;
gdjs.Boss_32FightCode.GDAnswerYesObjects3.length = 0;
gdjs.Boss_32FightCode.GDAnswerYesObjects4.length = 0;
gdjs.Boss_32FightCode.GDAnswerYesObjects5.length = 0;
gdjs.Boss_32FightCode.GDAnswerYesObjects6.length = 0;
gdjs.Boss_32FightCode.GDSpawnStarterObjects1.length = 0;
gdjs.Boss_32FightCode.GDSpawnStarterObjects2.length = 0;
gdjs.Boss_32FightCode.GDSpawnStarterObjects3.length = 0;
gdjs.Boss_32FightCode.GDSpawnStarterObjects4.length = 0;
gdjs.Boss_32FightCode.GDSpawnStarterObjects5.length = 0;
gdjs.Boss_32FightCode.GDSpawnStarterObjects6.length = 0;
gdjs.Boss_32FightCode.GDStarObjects1.length = 0;
gdjs.Boss_32FightCode.GDStarObjects2.length = 0;
gdjs.Boss_32FightCode.GDStarObjects3.length = 0;
gdjs.Boss_32FightCode.GDStarObjects4.length = 0;
gdjs.Boss_32FightCode.GDStarObjects5.length = 0;
gdjs.Boss_32FightCode.GDStarObjects6.length = 0;
gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects1.length = 0;
gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects2.length = 0;
gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects3.length = 0;
gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects4.length = 0;
gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects5.length = 0;
gdjs.Boss_32FightCode.GDHard_9595Tank_9595SpawnerObjects6.length = 0;
gdjs.Boss_32FightCode.GDDownLeftMarkerObjects1.length = 0;
gdjs.Boss_32FightCode.GDDownLeftMarkerObjects2.length = 0;
gdjs.Boss_32FightCode.GDDownLeftMarkerObjects3.length = 0;
gdjs.Boss_32FightCode.GDDownLeftMarkerObjects4.length = 0;
gdjs.Boss_32FightCode.GDDownLeftMarkerObjects5.length = 0;
gdjs.Boss_32FightCode.GDDownLeftMarkerObjects6.length = 0;
gdjs.Boss_32FightCode.GDDownRightMarkerObjects1.length = 0;
gdjs.Boss_32FightCode.GDDownRightMarkerObjects2.length = 0;
gdjs.Boss_32FightCode.GDDownRightMarkerObjects3.length = 0;
gdjs.Boss_32FightCode.GDDownRightMarkerObjects4.length = 0;
gdjs.Boss_32FightCode.GDDownRightMarkerObjects5.length = 0;
gdjs.Boss_32FightCode.GDDownRightMarkerObjects6.length = 0;
gdjs.Boss_32FightCode.GDRightMarkerObjects1.length = 0;
gdjs.Boss_32FightCode.GDRightMarkerObjects2.length = 0;
gdjs.Boss_32FightCode.GDRightMarkerObjects3.length = 0;
gdjs.Boss_32FightCode.GDRightMarkerObjects4.length = 0;
gdjs.Boss_32FightCode.GDRightMarkerObjects5.length = 0;
gdjs.Boss_32FightCode.GDRightMarkerObjects6.length = 0;
gdjs.Boss_32FightCode.GDLeftMarkerObjects1.length = 0;
gdjs.Boss_32FightCode.GDLeftMarkerObjects2.length = 0;
gdjs.Boss_32FightCode.GDLeftMarkerObjects3.length = 0;
gdjs.Boss_32FightCode.GDLeftMarkerObjects4.length = 0;
gdjs.Boss_32FightCode.GDLeftMarkerObjects5.length = 0;
gdjs.Boss_32FightCode.GDLeftMarkerObjects6.length = 0;
gdjs.Boss_32FightCode.GDUpLeftMarkerObjects1.length = 0;
gdjs.Boss_32FightCode.GDUpLeftMarkerObjects2.length = 0;
gdjs.Boss_32FightCode.GDUpLeftMarkerObjects3.length = 0;
gdjs.Boss_32FightCode.GDUpLeftMarkerObjects4.length = 0;
gdjs.Boss_32FightCode.GDUpLeftMarkerObjects5.length = 0;
gdjs.Boss_32FightCode.GDUpLeftMarkerObjects6.length = 0;
gdjs.Boss_32FightCode.GDUpRightMarkerObjects1.length = 0;
gdjs.Boss_32FightCode.GDUpRightMarkerObjects2.length = 0;
gdjs.Boss_32FightCode.GDUpRightMarkerObjects3.length = 0;
gdjs.Boss_32FightCode.GDUpRightMarkerObjects4.length = 0;
gdjs.Boss_32FightCode.GDUpRightMarkerObjects5.length = 0;
gdjs.Boss_32FightCode.GDUpRightMarkerObjects6.length = 0;
gdjs.Boss_32FightCode.GDPlayerStatsObjects1.length = 0;
gdjs.Boss_32FightCode.GDPlayerStatsObjects2.length = 0;
gdjs.Boss_32FightCode.GDPlayerStatsObjects3.length = 0;
gdjs.Boss_32FightCode.GDPlayerStatsObjects4.length = 0;
gdjs.Boss_32FightCode.GDPlayerStatsObjects5.length = 0;
gdjs.Boss_32FightCode.GDPlayerStatsObjects6.length = 0;
gdjs.Boss_32FightCode.GDBossTankSpawnerObjects1.length = 0;
gdjs.Boss_32FightCode.GDBossTankSpawnerObjects2.length = 0;
gdjs.Boss_32FightCode.GDBossTankSpawnerObjects3.length = 0;
gdjs.Boss_32FightCode.GDBossTankSpawnerObjects4.length = 0;
gdjs.Boss_32FightCode.GDBossTankSpawnerObjects5.length = 0;
gdjs.Boss_32FightCode.GDBossTankSpawnerObjects6.length = 0;
gdjs.Boss_32FightCode.GDTransitionObjects1.length = 0;
gdjs.Boss_32FightCode.GDTransitionObjects2.length = 0;
gdjs.Boss_32FightCode.GDTransitionObjects3.length = 0;
gdjs.Boss_32FightCode.GDTransitionObjects4.length = 0;
gdjs.Boss_32FightCode.GDTransitionObjects5.length = 0;
gdjs.Boss_32FightCode.GDTransitionObjects6.length = 0;
gdjs.Boss_32FightCode.GDStarSpawnPointObjects1.length = 0;
gdjs.Boss_32FightCode.GDStarSpawnPointObjects2.length = 0;
gdjs.Boss_32FightCode.GDStarSpawnPointObjects3.length = 0;
gdjs.Boss_32FightCode.GDStarSpawnPointObjects4.length = 0;
gdjs.Boss_32FightCode.GDStarSpawnPointObjects5.length = 0;
gdjs.Boss_32FightCode.GDStarSpawnPointObjects6.length = 0;
gdjs.Boss_32FightCode.GDCollectAllStarsObjects1.length = 0;
gdjs.Boss_32FightCode.GDCollectAllStarsObjects2.length = 0;
gdjs.Boss_32FightCode.GDCollectAllStarsObjects3.length = 0;
gdjs.Boss_32FightCode.GDCollectAllStarsObjects4.length = 0;
gdjs.Boss_32FightCode.GDCollectAllStarsObjects5.length = 0;
gdjs.Boss_32FightCode.GDCollectAllStarsObjects6.length = 0;
gdjs.Boss_32FightCode.GDHardSpawnStarterObjects1.length = 0;
gdjs.Boss_32FightCode.GDHardSpawnStarterObjects2.length = 0;
gdjs.Boss_32FightCode.GDHardSpawnStarterObjects3.length = 0;
gdjs.Boss_32FightCode.GDHardSpawnStarterObjects4.length = 0;
gdjs.Boss_32FightCode.GDHardSpawnStarterObjects5.length = 0;
gdjs.Boss_32FightCode.GDHardSpawnStarterObjects6.length = 0;
gdjs.Boss_32FightCode.GDHealthPickUpObjects1.length = 0;
gdjs.Boss_32FightCode.GDHealthPickUpObjects2.length = 0;
gdjs.Boss_32FightCode.GDHealthPickUpObjects3.length = 0;
gdjs.Boss_32FightCode.GDHealthPickUpObjects4.length = 0;
gdjs.Boss_32FightCode.GDHealthPickUpObjects5.length = 0;
gdjs.Boss_32FightCode.GDHealthPickUpObjects6.length = 0;
gdjs.Boss_32FightCode.GDHealthUpgradeObjects1.length = 0;
gdjs.Boss_32FightCode.GDHealthUpgradeObjects2.length = 0;
gdjs.Boss_32FightCode.GDHealthUpgradeObjects3.length = 0;
gdjs.Boss_32FightCode.GDHealthUpgradeObjects4.length = 0;
gdjs.Boss_32FightCode.GDHealthUpgradeObjects5.length = 0;
gdjs.Boss_32FightCode.GDHealthUpgradeObjects6.length = 0;
gdjs.Boss_32FightCode.GDBossSpawnStarterObjects1.length = 0;
gdjs.Boss_32FightCode.GDBossSpawnStarterObjects2.length = 0;
gdjs.Boss_32FightCode.GDBossSpawnStarterObjects3.length = 0;
gdjs.Boss_32FightCode.GDBossSpawnStarterObjects4.length = 0;
gdjs.Boss_32FightCode.GDBossSpawnStarterObjects5.length = 0;
gdjs.Boss_32FightCode.GDBossSpawnStarterObjects6.length = 0;
gdjs.Boss_32FightCode.GDHealthPickUp2Objects1.length = 0;
gdjs.Boss_32FightCode.GDHealthPickUp2Objects2.length = 0;
gdjs.Boss_32FightCode.GDHealthPickUp2Objects3.length = 0;
gdjs.Boss_32FightCode.GDHealthPickUp2Objects4.length = 0;
gdjs.Boss_32FightCode.GDHealthPickUp2Objects5.length = 0;
gdjs.Boss_32FightCode.GDHealthPickUp2Objects6.length = 0;
gdjs.Boss_32FightCode.GDPlayerBoundaryObjects1.length = 0;
gdjs.Boss_32FightCode.GDPlayerBoundaryObjects2.length = 0;
gdjs.Boss_32FightCode.GDPlayerBoundaryObjects3.length = 0;
gdjs.Boss_32FightCode.GDPlayerBoundaryObjects4.length = 0;
gdjs.Boss_32FightCode.GDPlayerBoundaryObjects5.length = 0;
gdjs.Boss_32FightCode.GDPlayerBoundaryObjects6.length = 0;
gdjs.Boss_32FightCode.GDBossFightBoundaryObjects1.length = 0;
gdjs.Boss_32FightCode.GDBossFightBoundaryObjects2.length = 0;
gdjs.Boss_32FightCode.GDBossFightBoundaryObjects3.length = 0;
gdjs.Boss_32FightCode.GDBossFightBoundaryObjects4.length = 0;
gdjs.Boss_32FightCode.GDBossFightBoundaryObjects5.length = 0;
gdjs.Boss_32FightCode.GDBossFightBoundaryObjects6.length = 0;
gdjs.Boss_32FightCode.GDArrow2Objects1.length = 0;
gdjs.Boss_32FightCode.GDArrow2Objects2.length = 0;
gdjs.Boss_32FightCode.GDArrow2Objects3.length = 0;
gdjs.Boss_32FightCode.GDArrow2Objects4.length = 0;
gdjs.Boss_32FightCode.GDArrow2Objects5.length = 0;
gdjs.Boss_32FightCode.GDArrow2Objects6.length = 0;
gdjs.Boss_32FightCode.GDSpeedPowerUpObjects1.length = 0;
gdjs.Boss_32FightCode.GDSpeedPowerUpObjects2.length = 0;
gdjs.Boss_32FightCode.GDSpeedPowerUpObjects3.length = 0;
gdjs.Boss_32FightCode.GDSpeedPowerUpObjects4.length = 0;
gdjs.Boss_32FightCode.GDSpeedPowerUpObjects5.length = 0;
gdjs.Boss_32FightCode.GDSpeedPowerUpObjects6.length = 0;
gdjs.Boss_32FightCode.GDWooding_9595building2Objects1.length = 0;
gdjs.Boss_32FightCode.GDWooding_9595building2Objects2.length = 0;
gdjs.Boss_32FightCode.GDWooding_9595building2Objects3.length = 0;
gdjs.Boss_32FightCode.GDWooding_9595building2Objects4.length = 0;
gdjs.Boss_32FightCode.GDWooding_9595building2Objects5.length = 0;
gdjs.Boss_32FightCode.GDWooding_9595building2Objects6.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint2Objects1.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint2Objects2.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint2Objects3.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint2Objects4.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint2Objects5.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint2Objects6.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint3Objects1.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint3Objects2.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint3Objects3.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint3Objects4.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint3Objects5.length = 0;
gdjs.Boss_32FightCode.GDStarWayPoint3Objects6.length = 0;
gdjs.Boss_32FightCode.GDPanelResartObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelResartObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelResartObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelResartObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelResartObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelResartObjects6.length = 0;
gdjs.Boss_32FightCode.GDPanelObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelObjects6.length = 0;
gdjs.Boss_32FightCode.GDBackObjects1.length = 0;
gdjs.Boss_32FightCode.GDBackObjects2.length = 0;
gdjs.Boss_32FightCode.GDBackObjects3.length = 0;
gdjs.Boss_32FightCode.GDBackObjects4.length = 0;
gdjs.Boss_32FightCode.GDBackObjects5.length = 0;
gdjs.Boss_32FightCode.GDBackObjects6.length = 0;
gdjs.Boss_32FightCode.GDPlayObjects1.length = 0;
gdjs.Boss_32FightCode.GDPlayObjects2.length = 0;
gdjs.Boss_32FightCode.GDPlayObjects3.length = 0;
gdjs.Boss_32FightCode.GDPlayObjects4.length = 0;
gdjs.Boss_32FightCode.GDPlayObjects5.length = 0;
gdjs.Boss_32FightCode.GDPlayObjects6.length = 0;
gdjs.Boss_32FightCode.GDSoundONObjects1.length = 0;
gdjs.Boss_32FightCode.GDSoundONObjects2.length = 0;
gdjs.Boss_32FightCode.GDSoundONObjects3.length = 0;
gdjs.Boss_32FightCode.GDSoundONObjects4.length = 0;
gdjs.Boss_32FightCode.GDSoundONObjects5.length = 0;
gdjs.Boss_32FightCode.GDSoundONObjects6.length = 0;
gdjs.Boss_32FightCode.GDSoundOffObjects1.length = 0;
gdjs.Boss_32FightCode.GDSoundOffObjects2.length = 0;
gdjs.Boss_32FightCode.GDSoundOffObjects3.length = 0;
gdjs.Boss_32FightCode.GDSoundOffObjects4.length = 0;
gdjs.Boss_32FightCode.GDSoundOffObjects5.length = 0;
gdjs.Boss_32FightCode.GDSoundOffObjects6.length = 0;
gdjs.Boss_32FightCode.GDHomeObjects1.length = 0;
gdjs.Boss_32FightCode.GDHomeObjects2.length = 0;
gdjs.Boss_32FightCode.GDHomeObjects3.length = 0;
gdjs.Boss_32FightCode.GDHomeObjects4.length = 0;
gdjs.Boss_32FightCode.GDHomeObjects5.length = 0;
gdjs.Boss_32FightCode.GDHomeObjects6.length = 0;
gdjs.Boss_32FightCode.GDQuitObjects1.length = 0;
gdjs.Boss_32FightCode.GDQuitObjects2.length = 0;
gdjs.Boss_32FightCode.GDQuitObjects3.length = 0;
gdjs.Boss_32FightCode.GDQuitObjects4.length = 0;
gdjs.Boss_32FightCode.GDQuitObjects5.length = 0;
gdjs.Boss_32FightCode.GDQuitObjects6.length = 0;
gdjs.Boss_32FightCode.GDPanelHomeObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelHomeObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelHomeObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelHomeObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelHomeObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelHomeObjects6.length = 0;
gdjs.Boss_32FightCode.GDPanelPlayObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelPlayObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelPlayObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelPlayObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelPlayObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelPlayObjects6.length = 0;
gdjs.Boss_32FightCode.GDUICornerObjects1.length = 0;
gdjs.Boss_32FightCode.GDUICornerObjects2.length = 0;
gdjs.Boss_32FightCode.GDUICornerObjects3.length = 0;
gdjs.Boss_32FightCode.GDUICornerObjects4.length = 0;
gdjs.Boss_32FightCode.GDUICornerObjects5.length = 0;
gdjs.Boss_32FightCode.GDUICornerObjects6.length = 0;
gdjs.Boss_32FightCode.GDSettingsObjects1.length = 0;
gdjs.Boss_32FightCode.GDSettingsObjects2.length = 0;
gdjs.Boss_32FightCode.GDSettingsObjects3.length = 0;
gdjs.Boss_32FightCode.GDSettingsObjects4.length = 0;
gdjs.Boss_32FightCode.GDSettingsObjects5.length = 0;
gdjs.Boss_32FightCode.GDSettingsObjects6.length = 0;
gdjs.Boss_32FightCode.GDHeaderObjects1.length = 0;
gdjs.Boss_32FightCode.GDHeaderObjects2.length = 0;
gdjs.Boss_32FightCode.GDHeaderObjects3.length = 0;
gdjs.Boss_32FightCode.GDHeaderObjects4.length = 0;
gdjs.Boss_32FightCode.GDHeaderObjects5.length = 0;
gdjs.Boss_32FightCode.GDHeaderObjects6.length = 0;
gdjs.Boss_32FightCode.GDPanelLevelsObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelLevelsObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelLevelsObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelLevelsObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelLevelsObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelLevelsObjects6.length = 0;
gdjs.Boss_32FightCode.GDLevelsObjects1.length = 0;
gdjs.Boss_32FightCode.GDLevelsObjects2.length = 0;
gdjs.Boss_32FightCode.GDLevelsObjects3.length = 0;
gdjs.Boss_32FightCode.GDLevelsObjects4.length = 0;
gdjs.Boss_32FightCode.GDLevelsObjects5.length = 0;
gdjs.Boss_32FightCode.GDLevelsObjects6.length = 0;
gdjs.Boss_32FightCode.GDLevelCompletedObjects1.length = 0;
gdjs.Boss_32FightCode.GDLevelCompletedObjects2.length = 0;
gdjs.Boss_32FightCode.GDLevelCompletedObjects3.length = 0;
gdjs.Boss_32FightCode.GDLevelCompletedObjects4.length = 0;
gdjs.Boss_32FightCode.GDLevelCompletedObjects5.length = 0;
gdjs.Boss_32FightCode.GDLevelCompletedObjects6.length = 0;
gdjs.Boss_32FightCode.GDGameOverObjects1.length = 0;
gdjs.Boss_32FightCode.GDGameOverObjects2.length = 0;
gdjs.Boss_32FightCode.GDGameOverObjects3.length = 0;
gdjs.Boss_32FightCode.GDGameOverObjects4.length = 0;
gdjs.Boss_32FightCode.GDGameOverObjects5.length = 0;
gdjs.Boss_32FightCode.GDGameOverObjects6.length = 0;
gdjs.Boss_32FightCode.GDRestartObjects1.length = 0;
gdjs.Boss_32FightCode.GDRestartObjects2.length = 0;
gdjs.Boss_32FightCode.GDRestartObjects3.length = 0;
gdjs.Boss_32FightCode.GDRestartObjects4.length = 0;
gdjs.Boss_32FightCode.GDRestartObjects5.length = 0;
gdjs.Boss_32FightCode.GDRestartObjects6.length = 0;
gdjs.Boss_32FightCode.GDShootingTypePanelObjects1.length = 0;
gdjs.Boss_32FightCode.GDShootingTypePanelObjects2.length = 0;
gdjs.Boss_32FightCode.GDShootingTypePanelObjects3.length = 0;
gdjs.Boss_32FightCode.GDShootingTypePanelObjects4.length = 0;
gdjs.Boss_32FightCode.GDShootingTypePanelObjects5.length = 0;
gdjs.Boss_32FightCode.GDShootingTypePanelObjects6.length = 0;
gdjs.Boss_32FightCode.GDPanelCursorAimingObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelCursorAimingObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelCursorAimingObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelCursorAimingObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelCursorAimingObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelCursorAimingObjects6.length = 0;
gdjs.Boss_32FightCode.GDPanelEightDirectionAimingObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelEightDirectionAimingObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelEightDirectionAimingObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelEightDirectionAimingObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelEightDirectionAimingObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelEightDirectionAimingObjects6.length = 0;
gdjs.Boss_32FightCode.GDCursorAimingObjects1.length = 0;
gdjs.Boss_32FightCode.GDCursorAimingObjects2.length = 0;
gdjs.Boss_32FightCode.GDCursorAimingObjects3.length = 0;
gdjs.Boss_32FightCode.GDCursorAimingObjects4.length = 0;
gdjs.Boss_32FightCode.GDCursorAimingObjects5.length = 0;
gdjs.Boss_32FightCode.GDCursorAimingObjects6.length = 0;
gdjs.Boss_32FightCode.GDEightDirectionAimingObjects1.length = 0;
gdjs.Boss_32FightCode.GDEightDirectionAimingObjects2.length = 0;
gdjs.Boss_32FightCode.GDEightDirectionAimingObjects3.length = 0;
gdjs.Boss_32FightCode.GDEightDirectionAimingObjects4.length = 0;
gdjs.Boss_32FightCode.GDEightDirectionAimingObjects5.length = 0;
gdjs.Boss_32FightCode.GDEightDirectionAimingObjects6.length = 0;
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects1.length = 0;
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects2.length = 0;
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects3.length = 0;
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects4.length = 0;
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects5.length = 0;
gdjs.Boss_32FightCode.GDPlayer_9595Tank_9595bodyObjects6.length = 0;
gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects1.length = 0;
gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects2.length = 0;
gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects3.length = 0;
gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects4.length = 0;
gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects5.length = 0;
gdjs.Boss_32FightCode.GDPlayer_9595tank_9595turrentObjects6.length = 0;
gdjs.Boss_32FightCode.GDPauseObjects1.length = 0;
gdjs.Boss_32FightCode.GDPauseObjects2.length = 0;
gdjs.Boss_32FightCode.GDPauseObjects3.length = 0;
gdjs.Boss_32FightCode.GDPauseObjects4.length = 0;
gdjs.Boss_32FightCode.GDPauseObjects5.length = 0;
gdjs.Boss_32FightCode.GDPauseObjects6.length = 0;
gdjs.Boss_32FightCode.GDPanelResultsObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelResultsObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelResultsObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelResultsObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelResultsObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelResultsObjects6.length = 0;
gdjs.Boss_32FightCode.GDPanelTimeObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelTimeObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelTimeObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelTimeObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelTimeObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelTimeObjects6.length = 0;
gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelEnemiesDefeatedObjects6.length = 0;
gdjs.Boss_32FightCode.GDPanelDamageTakenObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelDamageTakenObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelDamageTakenObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelDamageTakenObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelDamageTakenObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelDamageTakenObjects6.length = 0;
gdjs.Boss_32FightCode.GDResultsObjects1.length = 0;
gdjs.Boss_32FightCode.GDResultsObjects2.length = 0;
gdjs.Boss_32FightCode.GDResultsObjects3.length = 0;
gdjs.Boss_32FightCode.GDResultsObjects4.length = 0;
gdjs.Boss_32FightCode.GDResultsObjects5.length = 0;
gdjs.Boss_32FightCode.GDResultsObjects6.length = 0;
gdjs.Boss_32FightCode.GDTimeObjects1.length = 0;
gdjs.Boss_32FightCode.GDTimeObjects2.length = 0;
gdjs.Boss_32FightCode.GDTimeObjects3.length = 0;
gdjs.Boss_32FightCode.GDTimeObjects4.length = 0;
gdjs.Boss_32FightCode.GDTimeObjects5.length = 0;
gdjs.Boss_32FightCode.GDTimeObjects6.length = 0;
gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects1.length = 0;
gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects2.length = 0;
gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects3.length = 0;
gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects4.length = 0;
gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects5.length = 0;
gdjs.Boss_32FightCode.GDEnemies_9595DefeatedObjects6.length = 0;
gdjs.Boss_32FightCode.GDAttempsObjects1.length = 0;
gdjs.Boss_32FightCode.GDAttempsObjects2.length = 0;
gdjs.Boss_32FightCode.GDAttempsObjects3.length = 0;
gdjs.Boss_32FightCode.GDAttempsObjects4.length = 0;
gdjs.Boss_32FightCode.GDAttempsObjects5.length = 0;
gdjs.Boss_32FightCode.GDAttempsObjects6.length = 0;
gdjs.Boss_32FightCode.GDDamage_9595TakenObjects1.length = 0;
gdjs.Boss_32FightCode.GDDamage_9595TakenObjects2.length = 0;
gdjs.Boss_32FightCode.GDDamage_9595TakenObjects3.length = 0;
gdjs.Boss_32FightCode.GDDamage_9595TakenObjects4.length = 0;
gdjs.Boss_32FightCode.GDDamage_9595TakenObjects5.length = 0;
gdjs.Boss_32FightCode.GDDamage_9595TakenObjects6.length = 0;
gdjs.Boss_32FightCode.GDHeader2Objects1.length = 0;
gdjs.Boss_32FightCode.GDHeader2Objects2.length = 0;
gdjs.Boss_32FightCode.GDHeader2Objects3.length = 0;
gdjs.Boss_32FightCode.GDHeader2Objects4.length = 0;
gdjs.Boss_32FightCode.GDHeader2Objects5.length = 0;
gdjs.Boss_32FightCode.GDHeader2Objects6.length = 0;
gdjs.Boss_32FightCode.GDPanelNextLevelObjects1.length = 0;
gdjs.Boss_32FightCode.GDPanelNextLevelObjects2.length = 0;
gdjs.Boss_32FightCode.GDPanelNextLevelObjects3.length = 0;
gdjs.Boss_32FightCode.GDPanelNextLevelObjects4.length = 0;
gdjs.Boss_32FightCode.GDPanelNextLevelObjects5.length = 0;
gdjs.Boss_32FightCode.GDPanelNextLevelObjects6.length = 0;
gdjs.Boss_32FightCode.GDPlay2Objects1.length = 0;
gdjs.Boss_32FightCode.GDPlay2Objects2.length = 0;
gdjs.Boss_32FightCode.GDPlay2Objects3.length = 0;
gdjs.Boss_32FightCode.GDPlay2Objects4.length = 0;
gdjs.Boss_32FightCode.GDPlay2Objects5.length = 0;
gdjs.Boss_32FightCode.GDPlay2Objects6.length = 0;
gdjs.Boss_32FightCode.GDHome2Objects1.length = 0;
gdjs.Boss_32FightCode.GDHome2Objects2.length = 0;
gdjs.Boss_32FightCode.GDHome2Objects3.length = 0;
gdjs.Boss_32FightCode.GDHome2Objects4.length = 0;
gdjs.Boss_32FightCode.GDHome2Objects5.length = 0;
gdjs.Boss_32FightCode.GDHome2Objects6.length = 0;
gdjs.Boss_32FightCode.GDArrowObjects1.length = 0;
gdjs.Boss_32FightCode.GDArrowObjects2.length = 0;
gdjs.Boss_32FightCode.GDArrowObjects3.length = 0;
gdjs.Boss_32FightCode.GDArrowObjects4.length = 0;
gdjs.Boss_32FightCode.GDArrowObjects5.length = 0;
gdjs.Boss_32FightCode.GDArrowObjects6.length = 0;
gdjs.Boss_32FightCode.GDPauseButtonObjects1.length = 0;
gdjs.Boss_32FightCode.GDPauseButtonObjects2.length = 0;
gdjs.Boss_32FightCode.GDPauseButtonObjects3.length = 0;
gdjs.Boss_32FightCode.GDPauseButtonObjects4.length = 0;
gdjs.Boss_32FightCode.GDPauseButtonObjects5.length = 0;
gdjs.Boss_32FightCode.GDPauseButtonObjects6.length = 0;
gdjs.Boss_32FightCode.GDRestartButtonObjects1.length = 0;
gdjs.Boss_32FightCode.GDRestartButtonObjects2.length = 0;
gdjs.Boss_32FightCode.GDRestartButtonObjects3.length = 0;
gdjs.Boss_32FightCode.GDRestartButtonObjects4.length = 0;
gdjs.Boss_32FightCode.GDRestartButtonObjects5.length = 0;
gdjs.Boss_32FightCode.GDRestartButtonObjects6.length = 0;
gdjs.Boss_32FightCode.GDResumeButtonObjects1.length = 0;
gdjs.Boss_32FightCode.GDResumeButtonObjects2.length = 0;
gdjs.Boss_32FightCode.GDResumeButtonObjects3.length = 0;
gdjs.Boss_32FightCode.GDResumeButtonObjects4.length = 0;
gdjs.Boss_32FightCode.GDResumeButtonObjects5.length = 0;
gdjs.Boss_32FightCode.GDResumeButtonObjects6.length = 0;
gdjs.Boss_32FightCode.GDPausedTitleObjects1.length = 0;
gdjs.Boss_32FightCode.GDPausedTitleObjects2.length = 0;
gdjs.Boss_32FightCode.GDPausedTitleObjects3.length = 0;
gdjs.Boss_32FightCode.GDPausedTitleObjects4.length = 0;
gdjs.Boss_32FightCode.GDPausedTitleObjects5.length = 0;
gdjs.Boss_32FightCode.GDPausedTitleObjects6.length = 0;
gdjs.Boss_32FightCode.GDTutorialButtonObjects1.length = 0;
gdjs.Boss_32FightCode.GDTutorialButtonObjects2.length = 0;
gdjs.Boss_32FightCode.GDTutorialButtonObjects3.length = 0;
gdjs.Boss_32FightCode.GDTutorialButtonObjects4.length = 0;
gdjs.Boss_32FightCode.GDTutorialButtonObjects5.length = 0;
gdjs.Boss_32FightCode.GDTutorialButtonObjects6.length = 0;
gdjs.Boss_32FightCode.GDTutorialBackButtonObjects1.length = 0;
gdjs.Boss_32FightCode.GDTutorialBackButtonObjects2.length = 0;
gdjs.Boss_32FightCode.GDTutorialBackButtonObjects3.length = 0;
gdjs.Boss_32FightCode.GDTutorialBackButtonObjects4.length = 0;
gdjs.Boss_32FightCode.GDTutorialBackButtonObjects5.length = 0;
gdjs.Boss_32FightCode.GDTutorialBackButtonObjects6.length = 0;
gdjs.Boss_32FightCode.GDTutorialTitleObjects1.length = 0;
gdjs.Boss_32FightCode.GDTutorialTitleObjects2.length = 0;
gdjs.Boss_32FightCode.GDTutorialTitleObjects3.length = 0;
gdjs.Boss_32FightCode.GDTutorialTitleObjects4.length = 0;
gdjs.Boss_32FightCode.GDTutorialTitleObjects5.length = 0;
gdjs.Boss_32FightCode.GDTutorialTitleObjects6.length = 0;
gdjs.Boss_32FightCode.GDTutorialTextObjects1.length = 0;
gdjs.Boss_32FightCode.GDTutorialTextObjects2.length = 0;
gdjs.Boss_32FightCode.GDTutorialTextObjects3.length = 0;
gdjs.Boss_32FightCode.GDTutorialTextObjects4.length = 0;
gdjs.Boss_32FightCode.GDTutorialTextObjects5.length = 0;
gdjs.Boss_32FightCode.GDTutorialTextObjects6.length = 0;
gdjs.Boss_32FightCode.GDTutorialPanelObjects1.length = 0;
gdjs.Boss_32FightCode.GDTutorialPanelObjects2.length = 0;
gdjs.Boss_32FightCode.GDTutorialPanelObjects3.length = 0;
gdjs.Boss_32FightCode.GDTutorialPanelObjects4.length = 0;
gdjs.Boss_32FightCode.GDTutorialPanelObjects5.length = 0;
gdjs.Boss_32FightCode.GDTutorialPanelObjects6.length = 0;
gdjs.Boss_32FightCode.GDLogoObjects1.length = 0;
gdjs.Boss_32FightCode.GDLogoObjects2.length = 0;
gdjs.Boss_32FightCode.GDLogoObjects3.length = 0;
gdjs.Boss_32FightCode.GDLogoObjects4.length = 0;
gdjs.Boss_32FightCode.GDLogoObjects5.length = 0;
gdjs.Boss_32FightCode.GDLogoObjects6.length = 0;
gdjs.Boss_32FightCode.GDTextOnlyLogoObjects1.length = 0;
gdjs.Boss_32FightCode.GDTextOnlyLogoObjects2.length = 0;
gdjs.Boss_32FightCode.GDTextOnlyLogoObjects3.length = 0;
gdjs.Boss_32FightCode.GDTextOnlyLogoObjects4.length = 0;
gdjs.Boss_32FightCode.GDTextOnlyLogoObjects5.length = 0;
gdjs.Boss_32FightCode.GDTextOnlyLogoObjects6.length = 0;


return;

}

gdjs['Boss_32FightCode'] = gdjs.Boss_32FightCode;
