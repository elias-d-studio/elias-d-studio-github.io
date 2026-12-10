gdjs.Level2Code = {};
gdjs.Level2Code.localVariables = [];
gdjs.Level2Code.idToCallbackMap = new Map();
gdjs.Level2Code.forEachIndex2 = 0;

gdjs.Level2Code.forEachIndex3 = 0;

gdjs.Level2Code.forEachIndex4 = 0;

gdjs.Level2Code.forEachObjects2 = [];

gdjs.Level2Code.forEachObjects3 = [];

gdjs.Level2Code.forEachObjects4 = [];

gdjs.Level2Code.forEachTemporary2 = null;

gdjs.Level2Code.forEachTemporary3 = null;

gdjs.Level2Code.forEachTemporary4 = null;

gdjs.Level2Code.forEachTotalCount2 = 0;

gdjs.Level2Code.forEachTotalCount3 = 0;

gdjs.Level2Code.forEachTotalCount4 = 0;

gdjs.Level2Code.GDShellObjects1= [];
gdjs.Level2Code.GDShellObjects2= [];
gdjs.Level2Code.GDShellObjects3= [];
gdjs.Level2Code.GDShellObjects4= [];
gdjs.Level2Code.GDShellObjects5= [];
gdjs.Level2Code.GDShellObjects6= [];
gdjs.Level2Code.GDMaintilemapObjects1= [];
gdjs.Level2Code.GDMaintilemapObjects2= [];
gdjs.Level2Code.GDMaintilemapObjects3= [];
gdjs.Level2Code.GDMaintilemapObjects4= [];
gdjs.Level2Code.GDMaintilemapObjects5= [];
gdjs.Level2Code.GDMaintilemapObjects6= [];
gdjs.Level2Code.GDTree1Objects1= [];
gdjs.Level2Code.GDTree1Objects2= [];
gdjs.Level2Code.GDTree1Objects3= [];
gdjs.Level2Code.GDTree1Objects4= [];
gdjs.Level2Code.GDTree1Objects5= [];
gdjs.Level2Code.GDTree1Objects6= [];
gdjs.Level2Code.GDTree1_9595colour2Objects1= [];
gdjs.Level2Code.GDTree1_9595colour2Objects2= [];
gdjs.Level2Code.GDTree1_9595colour2Objects3= [];
gdjs.Level2Code.GDTree1_9595colour2Objects4= [];
gdjs.Level2Code.GDTree1_9595colour2Objects5= [];
gdjs.Level2Code.GDTree1_9595colour2Objects6= [];
gdjs.Level2Code.GDTree2Objects1= [];
gdjs.Level2Code.GDTree2Objects2= [];
gdjs.Level2Code.GDTree2Objects3= [];
gdjs.Level2Code.GDTree2Objects4= [];
gdjs.Level2Code.GDTree2Objects5= [];
gdjs.Level2Code.GDTree2Objects6= [];
gdjs.Level2Code.GDTree2_9595small_9595colour2Objects1= [];
gdjs.Level2Code.GDTree2_9595small_9595colour2Objects2= [];
gdjs.Level2Code.GDTree2_9595small_9595colour2Objects3= [];
gdjs.Level2Code.GDTree2_9595small_9595colour2Objects4= [];
gdjs.Level2Code.GDTree2_9595small_9595colour2Objects5= [];
gdjs.Level2Code.GDTree2_9595small_9595colour2Objects6= [];
gdjs.Level2Code.GDRock1Objects1= [];
gdjs.Level2Code.GDRock1Objects2= [];
gdjs.Level2Code.GDRock1Objects3= [];
gdjs.Level2Code.GDRock1Objects4= [];
gdjs.Level2Code.GDRock1Objects5= [];
gdjs.Level2Code.GDRock1Objects6= [];
gdjs.Level2Code.GDRock2Objects1= [];
gdjs.Level2Code.GDRock2Objects2= [];
gdjs.Level2Code.GDRock2Objects3= [];
gdjs.Level2Code.GDRock2Objects4= [];
gdjs.Level2Code.GDRock2Objects5= [];
gdjs.Level2Code.GDRock2Objects6= [];
gdjs.Level2Code.GDRock3Objects1= [];
gdjs.Level2Code.GDRock3Objects2= [];
gdjs.Level2Code.GDRock3Objects3= [];
gdjs.Level2Code.GDRock3Objects4= [];
gdjs.Level2Code.GDRock3Objects5= [];
gdjs.Level2Code.GDRock3Objects6= [];
gdjs.Level2Code.GDRock_9595colour2Objects1= [];
gdjs.Level2Code.GDRock_9595colour2Objects2= [];
gdjs.Level2Code.GDRock_9595colour2Objects3= [];
gdjs.Level2Code.GDRock_9595colour2Objects4= [];
gdjs.Level2Code.GDRock_9595colour2Objects5= [];
gdjs.Level2Code.GDRock_9595colour2Objects6= [];
gdjs.Level2Code.GDTree2_9595colour2Objects1= [];
gdjs.Level2Code.GDTree2_9595colour2Objects2= [];
gdjs.Level2Code.GDTree2_9595colour2Objects3= [];
gdjs.Level2Code.GDTree2_9595colour2Objects4= [];
gdjs.Level2Code.GDTree2_9595colour2Objects5= [];
gdjs.Level2Code.GDTree2_9595colour2Objects6= [];
gdjs.Level2Code.GDTentObjects1= [];
gdjs.Level2Code.GDTentObjects2= [];
gdjs.Level2Code.GDTentObjects3= [];
gdjs.Level2Code.GDTentObjects4= [];
gdjs.Level2Code.GDTentObjects5= [];
gdjs.Level2Code.GDTentObjects6= [];
gdjs.Level2Code.GDBuilding1Objects1= [];
gdjs.Level2Code.GDBuilding1Objects2= [];
gdjs.Level2Code.GDBuilding1Objects3= [];
gdjs.Level2Code.GDBuilding1Objects4= [];
gdjs.Level2Code.GDBuilding1Objects5= [];
gdjs.Level2Code.GDBuilding1Objects6= [];
gdjs.Level2Code.GDBuilding2Objects1= [];
gdjs.Level2Code.GDBuilding2Objects2= [];
gdjs.Level2Code.GDBuilding2Objects3= [];
gdjs.Level2Code.GDBuilding2Objects4= [];
gdjs.Level2Code.GDBuilding2Objects5= [];
gdjs.Level2Code.GDBuilding2Objects6= [];
gdjs.Level2Code.GDTent2Objects1= [];
gdjs.Level2Code.GDTent2Objects2= [];
gdjs.Level2Code.GDTent2Objects3= [];
gdjs.Level2Code.GDTent2Objects4= [];
gdjs.Level2Code.GDTent2Objects5= [];
gdjs.Level2Code.GDTent2Objects6= [];
gdjs.Level2Code.GDTent3Objects1= [];
gdjs.Level2Code.GDTent3Objects2= [];
gdjs.Level2Code.GDTent3Objects3= [];
gdjs.Level2Code.GDTent3Objects4= [];
gdjs.Level2Code.GDTent3Objects5= [];
gdjs.Level2Code.GDTent3Objects6= [];
gdjs.Level2Code.GDFortifications1Objects1= [];
gdjs.Level2Code.GDFortifications1Objects2= [];
gdjs.Level2Code.GDFortifications1Objects3= [];
gdjs.Level2Code.GDFortifications1Objects4= [];
gdjs.Level2Code.GDFortifications1Objects5= [];
gdjs.Level2Code.GDFortifications1Objects6= [];
gdjs.Level2Code.GDForifications_95952Objects1= [];
gdjs.Level2Code.GDForifications_95952Objects2= [];
gdjs.Level2Code.GDForifications_95952Objects3= [];
gdjs.Level2Code.GDForifications_95952Objects4= [];
gdjs.Level2Code.GDForifications_95952Objects5= [];
gdjs.Level2Code.GDForifications_95952Objects6= [];
gdjs.Level2Code.GDForifications1_9595circleObjects1= [];
gdjs.Level2Code.GDForifications1_9595circleObjects2= [];
gdjs.Level2Code.GDForifications1_9595circleObjects3= [];
gdjs.Level2Code.GDForifications1_9595circleObjects4= [];
gdjs.Level2Code.GDForifications1_9595circleObjects5= [];
gdjs.Level2Code.GDForifications1_9595circleObjects6= [];
gdjs.Level2Code.GDWooding_9595buildingObjects1= [];
gdjs.Level2Code.GDWooding_9595buildingObjects2= [];
gdjs.Level2Code.GDWooding_9595buildingObjects3= [];
gdjs.Level2Code.GDWooding_9595buildingObjects4= [];
gdjs.Level2Code.GDWooding_9595buildingObjects5= [];
gdjs.Level2Code.GDWooding_9595buildingObjects6= [];
gdjs.Level2Code.GDWatchtowerObjects1= [];
gdjs.Level2Code.GDWatchtowerObjects2= [];
gdjs.Level2Code.GDWatchtowerObjects3= [];
gdjs.Level2Code.GDWatchtowerObjects4= [];
gdjs.Level2Code.GDWatchtowerObjects5= [];
gdjs.Level2Code.GDWatchtowerObjects6= [];
gdjs.Level2Code.GDBox1Objects1= [];
gdjs.Level2Code.GDBox1Objects2= [];
gdjs.Level2Code.GDBox1Objects3= [];
gdjs.Level2Code.GDBox1Objects4= [];
gdjs.Level2Code.GDBox1Objects5= [];
gdjs.Level2Code.GDBox1Objects6= [];
gdjs.Level2Code.GDGeneratorObjects1= [];
gdjs.Level2Code.GDGeneratorObjects2= [];
gdjs.Level2Code.GDGeneratorObjects3= [];
gdjs.Level2Code.GDGeneratorObjects4= [];
gdjs.Level2Code.GDGeneratorObjects5= [];
gdjs.Level2Code.GDGeneratorObjects6= [];
gdjs.Level2Code.GDBuilding_9595HilicoperpadObjects1= [];
gdjs.Level2Code.GDBuilding_9595HilicoperpadObjects2= [];
gdjs.Level2Code.GDBuilding_9595HilicoperpadObjects3= [];
gdjs.Level2Code.GDBuilding_9595HilicoperpadObjects4= [];
gdjs.Level2Code.GDBuilding_9595HilicoperpadObjects5= [];
gdjs.Level2Code.GDBuilding_9595HilicoperpadObjects6= [];
gdjs.Level2Code.GDDestroyed_9595buldingsObjects1= [];
gdjs.Level2Code.GDDestroyed_9595buldingsObjects2= [];
gdjs.Level2Code.GDDestroyed_9595buldingsObjects3= [];
gdjs.Level2Code.GDDestroyed_9595buldingsObjects4= [];
gdjs.Level2Code.GDDestroyed_9595buldingsObjects5= [];
gdjs.Level2Code.GDDestroyed_9595buldingsObjects6= [];
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects1= [];
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2= [];
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3= [];
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4= [];
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5= [];
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects6= [];
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects1= [];
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2= [];
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3= [];
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4= [];
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects5= [];
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects6= [];
gdjs.Level2Code.GDEnemy_9595spawnerObjects1= [];
gdjs.Level2Code.GDEnemy_9595spawnerObjects2= [];
gdjs.Level2Code.GDEnemy_9595spawnerObjects3= [];
gdjs.Level2Code.GDEnemy_9595spawnerObjects4= [];
gdjs.Level2Code.GDEnemy_9595spawnerObjects5= [];
gdjs.Level2Code.GDEnemy_9595spawnerObjects6= [];
gdjs.Level2Code.GDWayPointObjects1= [];
gdjs.Level2Code.GDWayPointObjects2= [];
gdjs.Level2Code.GDWayPointObjects3= [];
gdjs.Level2Code.GDWayPointObjects4= [];
gdjs.Level2Code.GDWayPointObjects5= [];
gdjs.Level2Code.GDWayPointObjects6= [];
gdjs.Level2Code.GDUpMarkerObjects1= [];
gdjs.Level2Code.GDUpMarkerObjects2= [];
gdjs.Level2Code.GDUpMarkerObjects3= [];
gdjs.Level2Code.GDUpMarkerObjects4= [];
gdjs.Level2Code.GDUpMarkerObjects5= [];
gdjs.Level2Code.GDUpMarkerObjects6= [];
gdjs.Level2Code.GDDownMarkerObjects1= [];
gdjs.Level2Code.GDDownMarkerObjects2= [];
gdjs.Level2Code.GDDownMarkerObjects3= [];
gdjs.Level2Code.GDDownMarkerObjects4= [];
gdjs.Level2Code.GDDownMarkerObjects5= [];
gdjs.Level2Code.GDDownMarkerObjects6= [];
gdjs.Level2Code.GDEnemySpawnCheckPointObjects1= [];
gdjs.Level2Code.GDEnemySpawnCheckPointObjects2= [];
gdjs.Level2Code.GDEnemySpawnCheckPointObjects3= [];
gdjs.Level2Code.GDEnemySpawnCheckPointObjects4= [];
gdjs.Level2Code.GDEnemySpawnCheckPointObjects5= [];
gdjs.Level2Code.GDEnemySpawnCheckPointObjects6= [];
gdjs.Level2Code.GDExplosionObjects1= [];
gdjs.Level2Code.GDExplosionObjects2= [];
gdjs.Level2Code.GDExplosionObjects3= [];
gdjs.Level2Code.GDExplosionObjects4= [];
gdjs.Level2Code.GDExplosionObjects5= [];
gdjs.Level2Code.GDExplosionObjects6= [];
gdjs.Level2Code.GDExplosion2Objects1= [];
gdjs.Level2Code.GDExplosion2Objects2= [];
gdjs.Level2Code.GDExplosion2Objects3= [];
gdjs.Level2Code.GDExplosion2Objects4= [];
gdjs.Level2Code.GDExplosion2Objects5= [];
gdjs.Level2Code.GDExplosion2Objects6= [];
gdjs.Level2Code.GDExplosion3Objects1= [];
gdjs.Level2Code.GDExplosion3Objects2= [];
gdjs.Level2Code.GDExplosion3Objects3= [];
gdjs.Level2Code.GDExplosion3Objects4= [];
gdjs.Level2Code.GDExplosion3Objects5= [];
gdjs.Level2Code.GDExplosion3Objects6= [];
gdjs.Level2Code.GDExplosion4Objects1= [];
gdjs.Level2Code.GDExplosion4Objects2= [];
gdjs.Level2Code.GDExplosion4Objects3= [];
gdjs.Level2Code.GDExplosion4Objects4= [];
gdjs.Level2Code.GDExplosion4Objects5= [];
gdjs.Level2Code.GDExplosion4Objects6= [];
gdjs.Level2Code.GDWaterExplosionObjects1= [];
gdjs.Level2Code.GDWaterExplosionObjects2= [];
gdjs.Level2Code.GDWaterExplosionObjects3= [];
gdjs.Level2Code.GDWaterExplosionObjects4= [];
gdjs.Level2Code.GDWaterExplosionObjects5= [];
gdjs.Level2Code.GDWaterExplosionObjects6= [];
gdjs.Level2Code.GDExplosion5Objects1= [];
gdjs.Level2Code.GDExplosion5Objects2= [];
gdjs.Level2Code.GDExplosion5Objects3= [];
gdjs.Level2Code.GDExplosion5Objects4= [];
gdjs.Level2Code.GDExplosion5Objects5= [];
gdjs.Level2Code.GDExplosion5Objects6= [];
gdjs.Level2Code.GDPlayerHealthBarObjects1= [];
gdjs.Level2Code.GDPlayerHealthBarObjects2= [];
gdjs.Level2Code.GDPlayerHealthBarObjects3= [];
gdjs.Level2Code.GDPlayerHealthBarObjects4= [];
gdjs.Level2Code.GDPlayerHealthBarObjects5= [];
gdjs.Level2Code.GDPlayerHealthBarObjects6= [];
gdjs.Level2Code.GDEnemyHealthBarObjects1= [];
gdjs.Level2Code.GDEnemyHealthBarObjects2= [];
gdjs.Level2Code.GDEnemyHealthBarObjects3= [];
gdjs.Level2Code.GDEnemyHealthBarObjects4= [];
gdjs.Level2Code.GDEnemyHealthBarObjects5= [];
gdjs.Level2Code.GDEnemyHealthBarObjects6= [];
gdjs.Level2Code.GDBulletObjects1= [];
gdjs.Level2Code.GDBulletObjects2= [];
gdjs.Level2Code.GDBulletObjects3= [];
gdjs.Level2Code.GDBulletObjects4= [];
gdjs.Level2Code.GDBulletObjects5= [];
gdjs.Level2Code.GDBulletObjects6= [];
gdjs.Level2Code.GDBuilding5Objects1= [];
gdjs.Level2Code.GDBuilding5Objects2= [];
gdjs.Level2Code.GDBuilding5Objects3= [];
gdjs.Level2Code.GDBuilding5Objects4= [];
gdjs.Level2Code.GDBuilding5Objects5= [];
gdjs.Level2Code.GDBuilding5Objects6= [];
gdjs.Level2Code.GDMedCenterObjects1= [];
gdjs.Level2Code.GDMedCenterObjects2= [];
gdjs.Level2Code.GDMedCenterObjects3= [];
gdjs.Level2Code.GDMedCenterObjects4= [];
gdjs.Level2Code.GDMedCenterObjects5= [];
gdjs.Level2Code.GDMedCenterObjects6= [];
gdjs.Level2Code.GDLargeTentObjects1= [];
gdjs.Level2Code.GDLargeTentObjects2= [];
gdjs.Level2Code.GDLargeTentObjects3= [];
gdjs.Level2Code.GDLargeTentObjects4= [];
gdjs.Level2Code.GDLargeTentObjects5= [];
gdjs.Level2Code.GDLargeTentObjects6= [];
gdjs.Level2Code.GDCommandCenterObjects1= [];
gdjs.Level2Code.GDCommandCenterObjects2= [];
gdjs.Level2Code.GDCommandCenterObjects3= [];
gdjs.Level2Code.GDCommandCenterObjects4= [];
gdjs.Level2Code.GDCommandCenterObjects5= [];
gdjs.Level2Code.GDCommandCenterObjects6= [];
gdjs.Level2Code.GDAreYouSureObjects1= [];
gdjs.Level2Code.GDAreYouSureObjects2= [];
gdjs.Level2Code.GDAreYouSureObjects3= [];
gdjs.Level2Code.GDAreYouSureObjects4= [];
gdjs.Level2Code.GDAreYouSureObjects5= [];
gdjs.Level2Code.GDAreYouSureObjects6= [];
gdjs.Level2Code.GDPanelAreYouSureObjects1= [];
gdjs.Level2Code.GDPanelAreYouSureObjects2= [];
gdjs.Level2Code.GDPanelAreYouSureObjects3= [];
gdjs.Level2Code.GDPanelAreYouSureObjects4= [];
gdjs.Level2Code.GDPanelAreYouSureObjects5= [];
gdjs.Level2Code.GDPanelAreYouSureObjects6= [];
gdjs.Level2Code.GDPanelYesObjects1= [];
gdjs.Level2Code.GDPanelYesObjects2= [];
gdjs.Level2Code.GDPanelYesObjects3= [];
gdjs.Level2Code.GDPanelYesObjects4= [];
gdjs.Level2Code.GDPanelYesObjects5= [];
gdjs.Level2Code.GDPanelYesObjects6= [];
gdjs.Level2Code.GDAnswerYesObjects1= [];
gdjs.Level2Code.GDAnswerYesObjects2= [];
gdjs.Level2Code.GDAnswerYesObjects3= [];
gdjs.Level2Code.GDAnswerYesObjects4= [];
gdjs.Level2Code.GDAnswerYesObjects5= [];
gdjs.Level2Code.GDAnswerYesObjects6= [];
gdjs.Level2Code.GDSpawnStarterObjects1= [];
gdjs.Level2Code.GDSpawnStarterObjects2= [];
gdjs.Level2Code.GDSpawnStarterObjects3= [];
gdjs.Level2Code.GDSpawnStarterObjects4= [];
gdjs.Level2Code.GDSpawnStarterObjects5= [];
gdjs.Level2Code.GDSpawnStarterObjects6= [];
gdjs.Level2Code.GDStarObjects1= [];
gdjs.Level2Code.GDStarObjects2= [];
gdjs.Level2Code.GDStarObjects3= [];
gdjs.Level2Code.GDStarObjects4= [];
gdjs.Level2Code.GDStarObjects5= [];
gdjs.Level2Code.GDStarObjects6= [];
gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects1= [];
gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects2= [];
gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects3= [];
gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects4= [];
gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects5= [];
gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects6= [];
gdjs.Level2Code.GDDownLeftMarkerObjects1= [];
gdjs.Level2Code.GDDownLeftMarkerObjects2= [];
gdjs.Level2Code.GDDownLeftMarkerObjects3= [];
gdjs.Level2Code.GDDownLeftMarkerObjects4= [];
gdjs.Level2Code.GDDownLeftMarkerObjects5= [];
gdjs.Level2Code.GDDownLeftMarkerObjects6= [];
gdjs.Level2Code.GDDownRightMarkerObjects1= [];
gdjs.Level2Code.GDDownRightMarkerObjects2= [];
gdjs.Level2Code.GDDownRightMarkerObjects3= [];
gdjs.Level2Code.GDDownRightMarkerObjects4= [];
gdjs.Level2Code.GDDownRightMarkerObjects5= [];
gdjs.Level2Code.GDDownRightMarkerObjects6= [];
gdjs.Level2Code.GDRightMarkerObjects1= [];
gdjs.Level2Code.GDRightMarkerObjects2= [];
gdjs.Level2Code.GDRightMarkerObjects3= [];
gdjs.Level2Code.GDRightMarkerObjects4= [];
gdjs.Level2Code.GDRightMarkerObjects5= [];
gdjs.Level2Code.GDRightMarkerObjects6= [];
gdjs.Level2Code.GDLeftMarkerObjects1= [];
gdjs.Level2Code.GDLeftMarkerObjects2= [];
gdjs.Level2Code.GDLeftMarkerObjects3= [];
gdjs.Level2Code.GDLeftMarkerObjects4= [];
gdjs.Level2Code.GDLeftMarkerObjects5= [];
gdjs.Level2Code.GDLeftMarkerObjects6= [];
gdjs.Level2Code.GDUpLeftMarkerObjects1= [];
gdjs.Level2Code.GDUpLeftMarkerObjects2= [];
gdjs.Level2Code.GDUpLeftMarkerObjects3= [];
gdjs.Level2Code.GDUpLeftMarkerObjects4= [];
gdjs.Level2Code.GDUpLeftMarkerObjects5= [];
gdjs.Level2Code.GDUpLeftMarkerObjects6= [];
gdjs.Level2Code.GDUpRightMarkerObjects1= [];
gdjs.Level2Code.GDUpRightMarkerObjects2= [];
gdjs.Level2Code.GDUpRightMarkerObjects3= [];
gdjs.Level2Code.GDUpRightMarkerObjects4= [];
gdjs.Level2Code.GDUpRightMarkerObjects5= [];
gdjs.Level2Code.GDUpRightMarkerObjects6= [];
gdjs.Level2Code.GDPlayerStatsObjects1= [];
gdjs.Level2Code.GDPlayerStatsObjects2= [];
gdjs.Level2Code.GDPlayerStatsObjects3= [];
gdjs.Level2Code.GDPlayerStatsObjects4= [];
gdjs.Level2Code.GDPlayerStatsObjects5= [];
gdjs.Level2Code.GDPlayerStatsObjects6= [];
gdjs.Level2Code.GDBossTankSpawnerObjects1= [];
gdjs.Level2Code.GDBossTankSpawnerObjects2= [];
gdjs.Level2Code.GDBossTankSpawnerObjects3= [];
gdjs.Level2Code.GDBossTankSpawnerObjects4= [];
gdjs.Level2Code.GDBossTankSpawnerObjects5= [];
gdjs.Level2Code.GDBossTankSpawnerObjects6= [];
gdjs.Level2Code.GDTransitionObjects1= [];
gdjs.Level2Code.GDTransitionObjects2= [];
gdjs.Level2Code.GDTransitionObjects3= [];
gdjs.Level2Code.GDTransitionObjects4= [];
gdjs.Level2Code.GDTransitionObjects5= [];
gdjs.Level2Code.GDTransitionObjects6= [];
gdjs.Level2Code.GDStarSpawnPointObjects1= [];
gdjs.Level2Code.GDStarSpawnPointObjects2= [];
gdjs.Level2Code.GDStarSpawnPointObjects3= [];
gdjs.Level2Code.GDStarSpawnPointObjects4= [];
gdjs.Level2Code.GDStarSpawnPointObjects5= [];
gdjs.Level2Code.GDStarSpawnPointObjects6= [];
gdjs.Level2Code.GDCollectAllStarsObjects1= [];
gdjs.Level2Code.GDCollectAllStarsObjects2= [];
gdjs.Level2Code.GDCollectAllStarsObjects3= [];
gdjs.Level2Code.GDCollectAllStarsObjects4= [];
gdjs.Level2Code.GDCollectAllStarsObjects5= [];
gdjs.Level2Code.GDCollectAllStarsObjects6= [];
gdjs.Level2Code.GDHardSpawnStarterObjects1= [];
gdjs.Level2Code.GDHardSpawnStarterObjects2= [];
gdjs.Level2Code.GDHardSpawnStarterObjects3= [];
gdjs.Level2Code.GDHardSpawnStarterObjects4= [];
gdjs.Level2Code.GDHardSpawnStarterObjects5= [];
gdjs.Level2Code.GDHardSpawnStarterObjects6= [];
gdjs.Level2Code.GDHealthPickUpObjects1= [];
gdjs.Level2Code.GDHealthPickUpObjects2= [];
gdjs.Level2Code.GDHealthPickUpObjects3= [];
gdjs.Level2Code.GDHealthPickUpObjects4= [];
gdjs.Level2Code.GDHealthPickUpObjects5= [];
gdjs.Level2Code.GDHealthPickUpObjects6= [];
gdjs.Level2Code.GDHealthUpgradeObjects1= [];
gdjs.Level2Code.GDHealthUpgradeObjects2= [];
gdjs.Level2Code.GDHealthUpgradeObjects3= [];
gdjs.Level2Code.GDHealthUpgradeObjects4= [];
gdjs.Level2Code.GDHealthUpgradeObjects5= [];
gdjs.Level2Code.GDHealthUpgradeObjects6= [];
gdjs.Level2Code.GDBossSpawnStarterObjects1= [];
gdjs.Level2Code.GDBossSpawnStarterObjects2= [];
gdjs.Level2Code.GDBossSpawnStarterObjects3= [];
gdjs.Level2Code.GDBossSpawnStarterObjects4= [];
gdjs.Level2Code.GDBossSpawnStarterObjects5= [];
gdjs.Level2Code.GDBossSpawnStarterObjects6= [];
gdjs.Level2Code.GDHealthPickUp2Objects1= [];
gdjs.Level2Code.GDHealthPickUp2Objects2= [];
gdjs.Level2Code.GDHealthPickUp2Objects3= [];
gdjs.Level2Code.GDHealthPickUp2Objects4= [];
gdjs.Level2Code.GDHealthPickUp2Objects5= [];
gdjs.Level2Code.GDHealthPickUp2Objects6= [];
gdjs.Level2Code.GDExtraEnemySpawnerObjects1= [];
gdjs.Level2Code.GDExtraEnemySpawnerObjects2= [];
gdjs.Level2Code.GDExtraEnemySpawnerObjects3= [];
gdjs.Level2Code.GDExtraEnemySpawnerObjects4= [];
gdjs.Level2Code.GDExtraEnemySpawnerObjects5= [];
gdjs.Level2Code.GDExtraEnemySpawnerObjects6= [];
gdjs.Level2Code.GDRightDirectionArrowChangerObjects1= [];
gdjs.Level2Code.GDRightDirectionArrowChangerObjects2= [];
gdjs.Level2Code.GDRightDirectionArrowChangerObjects3= [];
gdjs.Level2Code.GDRightDirectionArrowChangerObjects4= [];
gdjs.Level2Code.GDRightDirectionArrowChangerObjects5= [];
gdjs.Level2Code.GDRightDirectionArrowChangerObjects6= [];
gdjs.Level2Code.GDLeftDirectionArrowChangerObjects1= [];
gdjs.Level2Code.GDLeftDirectionArrowChangerObjects2= [];
gdjs.Level2Code.GDLeftDirectionArrowChangerObjects3= [];
gdjs.Level2Code.GDLeftDirectionArrowChangerObjects4= [];
gdjs.Level2Code.GDLeftDirectionArrowChangerObjects5= [];
gdjs.Level2Code.GDLeftDirectionArrowChangerObjects6= [];
gdjs.Level2Code.GDDownDirectionArrowChangerObjects1= [];
gdjs.Level2Code.GDDownDirectionArrowChangerObjects2= [];
gdjs.Level2Code.GDDownDirectionArrowChangerObjects3= [];
gdjs.Level2Code.GDDownDirectionArrowChangerObjects4= [];
gdjs.Level2Code.GDDownDirectionArrowChangerObjects5= [];
gdjs.Level2Code.GDDownDirectionArrowChangerObjects6= [];
gdjs.Level2Code.GDUpDirectionArrowChangerObjects1= [];
gdjs.Level2Code.GDUpDirectionArrowChangerObjects2= [];
gdjs.Level2Code.GDUpDirectionArrowChangerObjects3= [];
gdjs.Level2Code.GDUpDirectionArrowChangerObjects4= [];
gdjs.Level2Code.GDUpDirectionArrowChangerObjects5= [];
gdjs.Level2Code.GDUpDirectionArrowChangerObjects6= [];
gdjs.Level2Code.GDHelpArrowObjects1= [];
gdjs.Level2Code.GDHelpArrowObjects2= [];
gdjs.Level2Code.GDHelpArrowObjects3= [];
gdjs.Level2Code.GDHelpArrowObjects4= [];
gdjs.Level2Code.GDHelpArrowObjects5= [];
gdjs.Level2Code.GDHelpArrowObjects6= [];
gdjs.Level2Code.GDPanelResartObjects1= [];
gdjs.Level2Code.GDPanelResartObjects2= [];
gdjs.Level2Code.GDPanelResartObjects3= [];
gdjs.Level2Code.GDPanelResartObjects4= [];
gdjs.Level2Code.GDPanelResartObjects5= [];
gdjs.Level2Code.GDPanelResartObjects6= [];
gdjs.Level2Code.GDPanelObjects1= [];
gdjs.Level2Code.GDPanelObjects2= [];
gdjs.Level2Code.GDPanelObjects3= [];
gdjs.Level2Code.GDPanelObjects4= [];
gdjs.Level2Code.GDPanelObjects5= [];
gdjs.Level2Code.GDPanelObjects6= [];
gdjs.Level2Code.GDBackObjects1= [];
gdjs.Level2Code.GDBackObjects2= [];
gdjs.Level2Code.GDBackObjects3= [];
gdjs.Level2Code.GDBackObjects4= [];
gdjs.Level2Code.GDBackObjects5= [];
gdjs.Level2Code.GDBackObjects6= [];
gdjs.Level2Code.GDPlayObjects1= [];
gdjs.Level2Code.GDPlayObjects2= [];
gdjs.Level2Code.GDPlayObjects3= [];
gdjs.Level2Code.GDPlayObjects4= [];
gdjs.Level2Code.GDPlayObjects5= [];
gdjs.Level2Code.GDPlayObjects6= [];
gdjs.Level2Code.GDSoundONObjects1= [];
gdjs.Level2Code.GDSoundONObjects2= [];
gdjs.Level2Code.GDSoundONObjects3= [];
gdjs.Level2Code.GDSoundONObjects4= [];
gdjs.Level2Code.GDSoundONObjects5= [];
gdjs.Level2Code.GDSoundONObjects6= [];
gdjs.Level2Code.GDSoundOffObjects1= [];
gdjs.Level2Code.GDSoundOffObjects2= [];
gdjs.Level2Code.GDSoundOffObjects3= [];
gdjs.Level2Code.GDSoundOffObjects4= [];
gdjs.Level2Code.GDSoundOffObjects5= [];
gdjs.Level2Code.GDSoundOffObjects6= [];
gdjs.Level2Code.GDHomeObjects1= [];
gdjs.Level2Code.GDHomeObjects2= [];
gdjs.Level2Code.GDHomeObjects3= [];
gdjs.Level2Code.GDHomeObjects4= [];
gdjs.Level2Code.GDHomeObjects5= [];
gdjs.Level2Code.GDHomeObjects6= [];
gdjs.Level2Code.GDQuitObjects1= [];
gdjs.Level2Code.GDQuitObjects2= [];
gdjs.Level2Code.GDQuitObjects3= [];
gdjs.Level2Code.GDQuitObjects4= [];
gdjs.Level2Code.GDQuitObjects5= [];
gdjs.Level2Code.GDQuitObjects6= [];
gdjs.Level2Code.GDPanelHomeObjects1= [];
gdjs.Level2Code.GDPanelHomeObjects2= [];
gdjs.Level2Code.GDPanelHomeObjects3= [];
gdjs.Level2Code.GDPanelHomeObjects4= [];
gdjs.Level2Code.GDPanelHomeObjects5= [];
gdjs.Level2Code.GDPanelHomeObjects6= [];
gdjs.Level2Code.GDPanelPlayObjects1= [];
gdjs.Level2Code.GDPanelPlayObjects2= [];
gdjs.Level2Code.GDPanelPlayObjects3= [];
gdjs.Level2Code.GDPanelPlayObjects4= [];
gdjs.Level2Code.GDPanelPlayObjects5= [];
gdjs.Level2Code.GDPanelPlayObjects6= [];
gdjs.Level2Code.GDUICornerObjects1= [];
gdjs.Level2Code.GDUICornerObjects2= [];
gdjs.Level2Code.GDUICornerObjects3= [];
gdjs.Level2Code.GDUICornerObjects4= [];
gdjs.Level2Code.GDUICornerObjects5= [];
gdjs.Level2Code.GDUICornerObjects6= [];
gdjs.Level2Code.GDSettingsObjects1= [];
gdjs.Level2Code.GDSettingsObjects2= [];
gdjs.Level2Code.GDSettingsObjects3= [];
gdjs.Level2Code.GDSettingsObjects4= [];
gdjs.Level2Code.GDSettingsObjects5= [];
gdjs.Level2Code.GDSettingsObjects6= [];
gdjs.Level2Code.GDHeaderObjects1= [];
gdjs.Level2Code.GDHeaderObjects2= [];
gdjs.Level2Code.GDHeaderObjects3= [];
gdjs.Level2Code.GDHeaderObjects4= [];
gdjs.Level2Code.GDHeaderObjects5= [];
gdjs.Level2Code.GDHeaderObjects6= [];
gdjs.Level2Code.GDPanelLevelsObjects1= [];
gdjs.Level2Code.GDPanelLevelsObjects2= [];
gdjs.Level2Code.GDPanelLevelsObjects3= [];
gdjs.Level2Code.GDPanelLevelsObjects4= [];
gdjs.Level2Code.GDPanelLevelsObjects5= [];
gdjs.Level2Code.GDPanelLevelsObjects6= [];
gdjs.Level2Code.GDLevelsObjects1= [];
gdjs.Level2Code.GDLevelsObjects2= [];
gdjs.Level2Code.GDLevelsObjects3= [];
gdjs.Level2Code.GDLevelsObjects4= [];
gdjs.Level2Code.GDLevelsObjects5= [];
gdjs.Level2Code.GDLevelsObjects6= [];
gdjs.Level2Code.GDLevelCompletedObjects1= [];
gdjs.Level2Code.GDLevelCompletedObjects2= [];
gdjs.Level2Code.GDLevelCompletedObjects3= [];
gdjs.Level2Code.GDLevelCompletedObjects4= [];
gdjs.Level2Code.GDLevelCompletedObjects5= [];
gdjs.Level2Code.GDLevelCompletedObjects6= [];
gdjs.Level2Code.GDGameOverObjects1= [];
gdjs.Level2Code.GDGameOverObjects2= [];
gdjs.Level2Code.GDGameOverObjects3= [];
gdjs.Level2Code.GDGameOverObjects4= [];
gdjs.Level2Code.GDGameOverObjects5= [];
gdjs.Level2Code.GDGameOverObjects6= [];
gdjs.Level2Code.GDRestartObjects1= [];
gdjs.Level2Code.GDRestartObjects2= [];
gdjs.Level2Code.GDRestartObjects3= [];
gdjs.Level2Code.GDRestartObjects4= [];
gdjs.Level2Code.GDRestartObjects5= [];
gdjs.Level2Code.GDRestartObjects6= [];
gdjs.Level2Code.GDShootingTypePanelObjects1= [];
gdjs.Level2Code.GDShootingTypePanelObjects2= [];
gdjs.Level2Code.GDShootingTypePanelObjects3= [];
gdjs.Level2Code.GDShootingTypePanelObjects4= [];
gdjs.Level2Code.GDShootingTypePanelObjects5= [];
gdjs.Level2Code.GDShootingTypePanelObjects6= [];
gdjs.Level2Code.GDPanelCursorAimingObjects1= [];
gdjs.Level2Code.GDPanelCursorAimingObjects2= [];
gdjs.Level2Code.GDPanelCursorAimingObjects3= [];
gdjs.Level2Code.GDPanelCursorAimingObjects4= [];
gdjs.Level2Code.GDPanelCursorAimingObjects5= [];
gdjs.Level2Code.GDPanelCursorAimingObjects6= [];
gdjs.Level2Code.GDPanelEightDirectionAimingObjects1= [];
gdjs.Level2Code.GDPanelEightDirectionAimingObjects2= [];
gdjs.Level2Code.GDPanelEightDirectionAimingObjects3= [];
gdjs.Level2Code.GDPanelEightDirectionAimingObjects4= [];
gdjs.Level2Code.GDPanelEightDirectionAimingObjects5= [];
gdjs.Level2Code.GDPanelEightDirectionAimingObjects6= [];
gdjs.Level2Code.GDCursorAimingObjects1= [];
gdjs.Level2Code.GDCursorAimingObjects2= [];
gdjs.Level2Code.GDCursorAimingObjects3= [];
gdjs.Level2Code.GDCursorAimingObjects4= [];
gdjs.Level2Code.GDCursorAimingObjects5= [];
gdjs.Level2Code.GDCursorAimingObjects6= [];
gdjs.Level2Code.GDEightDirectionAimingObjects1= [];
gdjs.Level2Code.GDEightDirectionAimingObjects2= [];
gdjs.Level2Code.GDEightDirectionAimingObjects3= [];
gdjs.Level2Code.GDEightDirectionAimingObjects4= [];
gdjs.Level2Code.GDEightDirectionAimingObjects5= [];
gdjs.Level2Code.GDEightDirectionAimingObjects6= [];
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects1= [];
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2= [];
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3= [];
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4= [];
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5= [];
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects6= [];
gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects1= [];
gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects2= [];
gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3= [];
gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects4= [];
gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects5= [];
gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects6= [];
gdjs.Level2Code.GDPauseObjects1= [];
gdjs.Level2Code.GDPauseObjects2= [];
gdjs.Level2Code.GDPauseObjects3= [];
gdjs.Level2Code.GDPauseObjects4= [];
gdjs.Level2Code.GDPauseObjects5= [];
gdjs.Level2Code.GDPauseObjects6= [];
gdjs.Level2Code.GDPanelResultsObjects1= [];
gdjs.Level2Code.GDPanelResultsObjects2= [];
gdjs.Level2Code.GDPanelResultsObjects3= [];
gdjs.Level2Code.GDPanelResultsObjects4= [];
gdjs.Level2Code.GDPanelResultsObjects5= [];
gdjs.Level2Code.GDPanelResultsObjects6= [];
gdjs.Level2Code.GDPanelTimeObjects1= [];
gdjs.Level2Code.GDPanelTimeObjects2= [];
gdjs.Level2Code.GDPanelTimeObjects3= [];
gdjs.Level2Code.GDPanelTimeObjects4= [];
gdjs.Level2Code.GDPanelTimeObjects5= [];
gdjs.Level2Code.GDPanelTimeObjects6= [];
gdjs.Level2Code.GDPanelEnemiesDefeatedObjects1= [];
gdjs.Level2Code.GDPanelEnemiesDefeatedObjects2= [];
gdjs.Level2Code.GDPanelEnemiesDefeatedObjects3= [];
gdjs.Level2Code.GDPanelEnemiesDefeatedObjects4= [];
gdjs.Level2Code.GDPanelEnemiesDefeatedObjects5= [];
gdjs.Level2Code.GDPanelEnemiesDefeatedObjects6= [];
gdjs.Level2Code.GDPanelDamageTakenObjects1= [];
gdjs.Level2Code.GDPanelDamageTakenObjects2= [];
gdjs.Level2Code.GDPanelDamageTakenObjects3= [];
gdjs.Level2Code.GDPanelDamageTakenObjects4= [];
gdjs.Level2Code.GDPanelDamageTakenObjects5= [];
gdjs.Level2Code.GDPanelDamageTakenObjects6= [];
gdjs.Level2Code.GDResultsObjects1= [];
gdjs.Level2Code.GDResultsObjects2= [];
gdjs.Level2Code.GDResultsObjects3= [];
gdjs.Level2Code.GDResultsObjects4= [];
gdjs.Level2Code.GDResultsObjects5= [];
gdjs.Level2Code.GDResultsObjects6= [];
gdjs.Level2Code.GDTimeObjects1= [];
gdjs.Level2Code.GDTimeObjects2= [];
gdjs.Level2Code.GDTimeObjects3= [];
gdjs.Level2Code.GDTimeObjects4= [];
gdjs.Level2Code.GDTimeObjects5= [];
gdjs.Level2Code.GDTimeObjects6= [];
gdjs.Level2Code.GDEnemies_9595DefeatedObjects1= [];
gdjs.Level2Code.GDEnemies_9595DefeatedObjects2= [];
gdjs.Level2Code.GDEnemies_9595DefeatedObjects3= [];
gdjs.Level2Code.GDEnemies_9595DefeatedObjects4= [];
gdjs.Level2Code.GDEnemies_9595DefeatedObjects5= [];
gdjs.Level2Code.GDEnemies_9595DefeatedObjects6= [];
gdjs.Level2Code.GDAttempsObjects1= [];
gdjs.Level2Code.GDAttempsObjects2= [];
gdjs.Level2Code.GDAttempsObjects3= [];
gdjs.Level2Code.GDAttempsObjects4= [];
gdjs.Level2Code.GDAttempsObjects5= [];
gdjs.Level2Code.GDAttempsObjects6= [];
gdjs.Level2Code.GDDamage_9595TakenObjects1= [];
gdjs.Level2Code.GDDamage_9595TakenObjects2= [];
gdjs.Level2Code.GDDamage_9595TakenObjects3= [];
gdjs.Level2Code.GDDamage_9595TakenObjects4= [];
gdjs.Level2Code.GDDamage_9595TakenObjects5= [];
gdjs.Level2Code.GDDamage_9595TakenObjects6= [];
gdjs.Level2Code.GDHeader2Objects1= [];
gdjs.Level2Code.GDHeader2Objects2= [];
gdjs.Level2Code.GDHeader2Objects3= [];
gdjs.Level2Code.GDHeader2Objects4= [];
gdjs.Level2Code.GDHeader2Objects5= [];
gdjs.Level2Code.GDHeader2Objects6= [];
gdjs.Level2Code.GDPanelNextLevelObjects1= [];
gdjs.Level2Code.GDPanelNextLevelObjects2= [];
gdjs.Level2Code.GDPanelNextLevelObjects3= [];
gdjs.Level2Code.GDPanelNextLevelObjects4= [];
gdjs.Level2Code.GDPanelNextLevelObjects5= [];
gdjs.Level2Code.GDPanelNextLevelObjects6= [];
gdjs.Level2Code.GDPlay2Objects1= [];
gdjs.Level2Code.GDPlay2Objects2= [];
gdjs.Level2Code.GDPlay2Objects3= [];
gdjs.Level2Code.GDPlay2Objects4= [];
gdjs.Level2Code.GDPlay2Objects5= [];
gdjs.Level2Code.GDPlay2Objects6= [];
gdjs.Level2Code.GDHome2Objects1= [];
gdjs.Level2Code.GDHome2Objects2= [];
gdjs.Level2Code.GDHome2Objects3= [];
gdjs.Level2Code.GDHome2Objects4= [];
gdjs.Level2Code.GDHome2Objects5= [];
gdjs.Level2Code.GDHome2Objects6= [];
gdjs.Level2Code.GDArrowObjects1= [];
gdjs.Level2Code.GDArrowObjects2= [];
gdjs.Level2Code.GDArrowObjects3= [];
gdjs.Level2Code.GDArrowObjects4= [];
gdjs.Level2Code.GDArrowObjects5= [];
gdjs.Level2Code.GDArrowObjects6= [];
gdjs.Level2Code.GDPauseButtonObjects1= [];
gdjs.Level2Code.GDPauseButtonObjects2= [];
gdjs.Level2Code.GDPauseButtonObjects3= [];
gdjs.Level2Code.GDPauseButtonObjects4= [];
gdjs.Level2Code.GDPauseButtonObjects5= [];
gdjs.Level2Code.GDPauseButtonObjects6= [];
gdjs.Level2Code.GDRestartButtonObjects1= [];
gdjs.Level2Code.GDRestartButtonObjects2= [];
gdjs.Level2Code.GDRestartButtonObjects3= [];
gdjs.Level2Code.GDRestartButtonObjects4= [];
gdjs.Level2Code.GDRestartButtonObjects5= [];
gdjs.Level2Code.GDRestartButtonObjects6= [];
gdjs.Level2Code.GDResumeButtonObjects1= [];
gdjs.Level2Code.GDResumeButtonObjects2= [];
gdjs.Level2Code.GDResumeButtonObjects3= [];
gdjs.Level2Code.GDResumeButtonObjects4= [];
gdjs.Level2Code.GDResumeButtonObjects5= [];
gdjs.Level2Code.GDResumeButtonObjects6= [];
gdjs.Level2Code.GDPausedTitleObjects1= [];
gdjs.Level2Code.GDPausedTitleObjects2= [];
gdjs.Level2Code.GDPausedTitleObjects3= [];
gdjs.Level2Code.GDPausedTitleObjects4= [];
gdjs.Level2Code.GDPausedTitleObjects5= [];
gdjs.Level2Code.GDPausedTitleObjects6= [];
gdjs.Level2Code.GDTutorialButtonObjects1= [];
gdjs.Level2Code.GDTutorialButtonObjects2= [];
gdjs.Level2Code.GDTutorialButtonObjects3= [];
gdjs.Level2Code.GDTutorialButtonObjects4= [];
gdjs.Level2Code.GDTutorialButtonObjects5= [];
gdjs.Level2Code.GDTutorialButtonObjects6= [];
gdjs.Level2Code.GDTutorialBackButtonObjects1= [];
gdjs.Level2Code.GDTutorialBackButtonObjects2= [];
gdjs.Level2Code.GDTutorialBackButtonObjects3= [];
gdjs.Level2Code.GDTutorialBackButtonObjects4= [];
gdjs.Level2Code.GDTutorialBackButtonObjects5= [];
gdjs.Level2Code.GDTutorialBackButtonObjects6= [];
gdjs.Level2Code.GDTutorialTitleObjects1= [];
gdjs.Level2Code.GDTutorialTitleObjects2= [];
gdjs.Level2Code.GDTutorialTitleObjects3= [];
gdjs.Level2Code.GDTutorialTitleObjects4= [];
gdjs.Level2Code.GDTutorialTitleObjects5= [];
gdjs.Level2Code.GDTutorialTitleObjects6= [];
gdjs.Level2Code.GDTutorialTextObjects1= [];
gdjs.Level2Code.GDTutorialTextObjects2= [];
gdjs.Level2Code.GDTutorialTextObjects3= [];
gdjs.Level2Code.GDTutorialTextObjects4= [];
gdjs.Level2Code.GDTutorialTextObjects5= [];
gdjs.Level2Code.GDTutorialTextObjects6= [];
gdjs.Level2Code.GDTutorialPanelObjects1= [];
gdjs.Level2Code.GDTutorialPanelObjects2= [];
gdjs.Level2Code.GDTutorialPanelObjects3= [];
gdjs.Level2Code.GDTutorialPanelObjects4= [];
gdjs.Level2Code.GDTutorialPanelObjects5= [];
gdjs.Level2Code.GDTutorialPanelObjects6= [];
gdjs.Level2Code.GDLogoObjects1= [];
gdjs.Level2Code.GDLogoObjects2= [];
gdjs.Level2Code.GDLogoObjects3= [];
gdjs.Level2Code.GDLogoObjects4= [];
gdjs.Level2Code.GDLogoObjects5= [];
gdjs.Level2Code.GDLogoObjects6= [];
gdjs.Level2Code.GDTextOnlyLogoObjects1= [];
gdjs.Level2Code.GDTextOnlyLogoObjects2= [];
gdjs.Level2Code.GDTextOnlyLogoObjects3= [];
gdjs.Level2Code.GDTextOnlyLogoObjects4= [];
gdjs.Level2Code.GDTextOnlyLogoObjects5= [];
gdjs.Level2Code.GDTextOnlyLogoObjects6= [];


gdjs.Level2Code.asyncCallback26940988 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Level2Code.localVariables);
gdjs.copyArray(runtimeScene.getObjects("HelpArrow"), gdjs.Level2Code.GDHelpArrowObjects3);
{for(var i = 0, len = gdjs.Level2Code.GDHelpArrowObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDHelpArrowObjects3[i].hide();
}
}
gdjs.Level2Code.localVariables.length = 0;
}
gdjs.Level2Code.idToCallbackMap.set(26940988, gdjs.Level2Code.asyncCallback26940988);
gdjs.Level2Code.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Level2Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(3.5), (runtimeScene) => (gdjs.Level2Code.asyncCallback26940988(runtimeScene, asyncObjectsList)), 26940988, asyncObjectsList);
}
}

}


};gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPanelPlayObjects2Objects = Hashtable.newFrom({"PanelPlay": gdjs.Level2Code.GDPanelPlayObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPanelPlayObjects2Objects = Hashtable.newFrom({"PanelPlay": gdjs.Level2Code.GDPanelPlayObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPanelResartObjects2Objects = Hashtable.newFrom({"PanelResart": gdjs.Level2Code.GDPanelResartObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPauseObjects2Objects = Hashtable.newFrom({"Pause": gdjs.Level2Code.GDPauseObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPanelHomeObjects2Objects = Hashtable.newFrom({"PanelHome": gdjs.Level2Code.GDPanelHomeObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPanelYesObjects2Objects = Hashtable.newFrom({"PanelYes": gdjs.Level2Code.GDPanelYesObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDSoundOffObjects2Objects = Hashtable.newFrom({"SoundOff": gdjs.Level2Code.GDSoundOffObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDSoundONObjects2Objects = Hashtable.newFrom({"SoundON": gdjs.Level2Code.GDSoundONObjects2});
gdjs.Level2Code.asyncCallback26948052 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Level2Code.localVariables);
gdjs.copyArray(runtimeScene.getObjects("Attemps"), gdjs.Level2Code.GDAttempsObjects3);
gdjs.copyArray(runtimeScene.getObjects("Damage_Taken"), gdjs.Level2Code.GDDamage_9595TakenObjects3);
gdjs.copyArray(runtimeScene.getObjects("Enemies_Defeated"), gdjs.Level2Code.GDEnemies_9595DefeatedObjects3);
gdjs.copyArray(runtimeScene.getObjects("Header2"), gdjs.Level2Code.GDHeader2Objects3);
gdjs.copyArray(runtimeScene.getObjects("Home2"), gdjs.Level2Code.GDHome2Objects3);
gdjs.copyArray(runtimeScene.getObjects("PanelDamageTaken"), gdjs.Level2Code.GDPanelDamageTakenObjects3);
gdjs.copyArray(runtimeScene.getObjects("PanelEnemiesDefeated"), gdjs.Level2Code.GDPanelEnemiesDefeatedObjects3);
gdjs.copyArray(runtimeScene.getObjects("PanelNextLevel"), gdjs.Level2Code.GDPanelNextLevelObjects3);
gdjs.copyArray(runtimeScene.getObjects("PanelResults"), gdjs.Level2Code.GDPanelResultsObjects3);
gdjs.copyArray(runtimeScene.getObjects("PanelTime"), gdjs.Level2Code.GDPanelTimeObjects3);
gdjs.copyArray(runtimeScene.getObjects("Play2"), gdjs.Level2Code.GDPlay2Objects3);
gdjs.copyArray(runtimeScene.getObjects("Results"), gdjs.Level2Code.GDResultsObjects3);
gdjs.copyArray(runtimeScene.getObjects("Time"), gdjs.Level2Code.GDTimeObjects3);
{for(var i = 0, len = gdjs.Level2Code.GDEnemies_9595DefeatedObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemies_9595DefeatedObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDResultsObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDResultsObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDTimeObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDTimeObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDAttempsObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDAttempsObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDDamage_9595TakenObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDDamage_9595TakenObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDPanelTimeObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelTimeObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDPanelResultsObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelResultsObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDPanelEnemiesDefeatedObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelEnemiesDefeatedObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDPanelDamageTakenObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelDamageTakenObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDHeader2Objects3.length ;i < len;++i) {
    gdjs.Level2Code.GDHeader2Objects3[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDPanelNextLevelObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelNextLevelObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDPlay2Objects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPlay2Objects3[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDHome2Objects3.length ;i < len;++i) {
    gdjs.Level2Code.GDHome2Objects3[i].hide(false);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(2);
}
gdjs.Level2Code.localVariables.length = 0;
}
gdjs.Level2Code.idToCallbackMap.set(26948052, gdjs.Level2Code.asyncCallback26948052);
gdjs.Level2Code.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Level2Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.Level2Code.asyncCallback26948052(runtimeScene, asyncObjectsList)), 26948052, asyncObjectsList);
}
}

}


};gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPanelNextLevelObjects1Objects = Hashtable.newFrom({"PanelNextLevel": gdjs.Level2Code.GDPanelNextLevelObjects1});
gdjs.Level2Code.asyncCallback26952812 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Level2Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Boss Fight", false);
}
gdjs.Level2Code.localVariables.length = 0;
}
gdjs.Level2Code.idToCallbackMap.set(26952812, gdjs.Level2Code.asyncCallback26952812);
gdjs.Level2Code.eventsList2 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Level2Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Level2Code.asyncCallback26952812(runtimeScene, asyncObjectsList)), 26952812, asyncObjectsList);
}
}

}


};gdjs.Level2Code.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "5. Steel and Resolve (Loop).mp3", true, 25, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("AnswerYes"), gdjs.Level2Code.GDAnswerYesObjects2);
gdjs.copyArray(runtimeScene.getObjects("AreYouSure"), gdjs.Level2Code.GDAreYouSureObjects2);
gdjs.copyArray(runtimeScene.getObjects("Attemps"), gdjs.Level2Code.GDAttempsObjects2);
gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.Level2Code.GDBackObjects2);
gdjs.copyArray(runtimeScene.getObjects("BossSpawnStarter"), gdjs.Level2Code.GDBossSpawnStarterObjects2);
gdjs.copyArray(runtimeScene.getObjects("BossTankSpawner"), gdjs.Level2Code.GDBossTankSpawnerObjects2);
gdjs.copyArray(runtimeScene.getObjects("Damage_Taken"), gdjs.Level2Code.GDDamage_9595TakenObjects2);
gdjs.copyArray(runtimeScene.getObjects("DownDirectionArrowChanger"), gdjs.Level2Code.GDDownDirectionArrowChangerObjects2);
gdjs.copyArray(runtimeScene.getObjects("DownLeftMarker"), gdjs.Level2Code.GDDownLeftMarkerObjects2);
gdjs.copyArray(runtimeScene.getObjects("DownMarker"), gdjs.Level2Code.GDDownMarkerObjects2);
gdjs.copyArray(runtimeScene.getObjects("DownRightMarker"), gdjs.Level2Code.GDDownRightMarkerObjects2);
gdjs.copyArray(runtimeScene.getObjects("Enemies_Defeated"), gdjs.Level2Code.GDEnemies_9595DefeatedObjects2);
gdjs.copyArray(runtimeScene.getObjects("EnemySpawnCheckPoint"), gdjs.Level2Code.GDEnemySpawnCheckPointObjects2);
gdjs.copyArray(runtimeScene.getObjects("Enemy_spawner"), gdjs.Level2Code.GDEnemy_9595spawnerObjects2);
gdjs.copyArray(runtimeScene.getObjects("ExtraEnemySpawner"), gdjs.Level2Code.GDExtraEnemySpawnerObjects2);
gdjs.copyArray(runtimeScene.getObjects("HardSpawnStarter"), gdjs.Level2Code.GDHardSpawnStarterObjects2);
gdjs.copyArray(runtimeScene.getObjects("Hard_Tank_Spawner"), gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects2);
gdjs.copyArray(runtimeScene.getObjects("Header2"), gdjs.Level2Code.GDHeader2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Home"), gdjs.Level2Code.GDHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("Home2"), gdjs.Level2Code.GDHome2Objects2);
gdjs.copyArray(runtimeScene.getObjects("LeftDirectionArrowChanger"), gdjs.Level2Code.GDLeftDirectionArrowChangerObjects2);
gdjs.copyArray(runtimeScene.getObjects("LeftMarker"), gdjs.Level2Code.GDLeftMarkerObjects2);
gdjs.copyArray(runtimeScene.getObjects("LevelCompleted"), gdjs.Level2Code.GDLevelCompletedObjects2);
gdjs.copyArray(runtimeScene.getObjects("Panel"), gdjs.Level2Code.GDPanelObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelAreYouSure"), gdjs.Level2Code.GDPanelAreYouSureObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelDamageTaken"), gdjs.Level2Code.GDPanelDamageTakenObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelEnemiesDefeated"), gdjs.Level2Code.GDPanelEnemiesDefeatedObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelHome"), gdjs.Level2Code.GDPanelHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelNextLevel"), gdjs.Level2Code.GDPanelNextLevelObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelPlay"), gdjs.Level2Code.GDPanelPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelResart"), gdjs.Level2Code.GDPanelResartObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelResults"), gdjs.Level2Code.GDPanelResultsObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelTime"), gdjs.Level2Code.GDPanelTimeObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelYes"), gdjs.Level2Code.GDPanelYesObjects2);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.Level2Code.GDPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("Play2"), gdjs.Level2Code.GDPlay2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Restart"), gdjs.Level2Code.GDRestartObjects2);
gdjs.copyArray(runtimeScene.getObjects("Results"), gdjs.Level2Code.GDResultsObjects2);
gdjs.copyArray(runtimeScene.getObjects("RightDirectionArrowChanger"), gdjs.Level2Code.GDRightDirectionArrowChangerObjects2);
gdjs.copyArray(runtimeScene.getObjects("RightMarker"), gdjs.Level2Code.GDRightMarkerObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundON"), gdjs.Level2Code.GDSoundONObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundOff"), gdjs.Level2Code.GDSoundOffObjects2);
gdjs.copyArray(runtimeScene.getObjects("SpawnStarter"), gdjs.Level2Code.GDSpawnStarterObjects2);
gdjs.copyArray(runtimeScene.getObjects("StarSpawnPoint"), gdjs.Level2Code.GDStarSpawnPointObjects2);
gdjs.copyArray(runtimeScene.getObjects("Time"), gdjs.Level2Code.GDTimeObjects2);
gdjs.copyArray(runtimeScene.getObjects("Transition"), gdjs.Level2Code.GDTransitionObjects2);
gdjs.copyArray(runtimeScene.getObjects("UpDirectionArrowChanger"), gdjs.Level2Code.GDUpDirectionArrowChangerObjects2);
gdjs.copyArray(runtimeScene.getObjects("UpLeftMarker"), gdjs.Level2Code.GDUpLeftMarkerObjects2);
gdjs.copyArray(runtimeScene.getObjects("UpMarker"), gdjs.Level2Code.GDUpMarkerObjects2);
gdjs.copyArray(runtimeScene.getObjects("UpRightMarker"), gdjs.Level2Code.GDUpRightMarkerObjects2);
gdjs.copyArray(runtimeScene.getObjects("WayPoint"), gdjs.Level2Code.GDWayPointObjects2);
{for(var i = 0, len = gdjs.Level2Code.GDHomeObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDHomeObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDBackObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDBackObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDPanelObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDPlayObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDSoundONObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDSoundONObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDSoundOffObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDSoundOffObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDPanelHomeObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelHomeObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDPanelResartObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelResartObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDPanelPlayObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelPlayObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDRestartObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDRestartObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.Level2Code.GDPanelYesObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelYesObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDPanelAreYouSureObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelAreYouSureObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDAreYouSureObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDAreYouSureObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDAnswerYesObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDAnswerYesObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.Level2Code.GDTransitionObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDTransitionObjects2[i].getBehavior("FlashTransitionPainter").PaintEffect("C8C8C8", 1, "Flash", "Backward", 0, null);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDLevelCompletedObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDLevelCompletedObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595spawnerObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595spawnerObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDEnemySpawnCheckPointObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemySpawnCheckPointObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDDownMarkerObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDDownMarkerObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDWayPointObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDWayPointObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDUpMarkerObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDUpMarkerObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDDownLeftMarkerObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDDownLeftMarkerObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDSpawnStarterObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDSpawnStarterObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDDownRightMarkerObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDDownRightMarkerObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDRightMarkerObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDRightMarkerObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDLeftMarkerObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDLeftMarkerObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDUpRightMarkerObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDUpRightMarkerObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDUpLeftMarkerObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDUpLeftMarkerObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDBossTankSpawnerObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDBossTankSpawnerObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDStarSpawnPointObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDStarSpawnPointObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDHardSpawnStarterObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDHardSpawnStarterObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDBossSpawnStarterObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDBossSpawnStarterObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDRightDirectionArrowChangerObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDRightDirectionArrowChangerObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDLeftDirectionArrowChangerObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDLeftDirectionArrowChangerObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDUpDirectionArrowChangerObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDUpDirectionArrowChangerObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDDownDirectionArrowChangerObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDDownDirectionArrowChangerObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDExtraEnemySpawnerObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDExtraEnemySpawnerObjects2[i].hide();
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Time");
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemies_9595DefeatedObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemies_9595DefeatedObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDResultsObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDResultsObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDTimeObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDTimeObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDAttempsObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDAttempsObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDDamage_9595TakenObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDDamage_9595TakenObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDPanelTimeObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelTimeObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDPanelResultsObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelResultsObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDPanelEnemiesDefeatedObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelEnemiesDefeatedObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDPanelDamageTakenObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelDamageTakenObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDHeader2Objects2.length ;i < len;++i) {
    gdjs.Level2Code.GDHeader2Objects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDPanelNextLevelObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelNextLevelObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDPlay2Objects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlay2Objects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDHome2Objects2.length ;i < len;++i) {
    gdjs.Level2Code.GDHome2Objects2[i].hide();
}
}
{gdjs.evtsExt__CameraShake__SetLayerShakable.func(runtimeScene, true, "", null);
}
{gdjs.evtsExt__CameraShake__SetLayerShakable.func(runtimeScene, true, "Ground Layer", null);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.Level2Code.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.Level2Code.GDBackObjects2);
gdjs.copyArray(runtimeScene.getObjects("Home"), gdjs.Level2Code.GDHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("Panel"), gdjs.Level2Code.GDPanelObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelHome"), gdjs.Level2Code.GDPanelHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelPlay"), gdjs.Level2Code.GDPanelPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelResart"), gdjs.Level2Code.GDPanelResartObjects2);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.Level2Code.GDPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("Restart"), gdjs.Level2Code.GDRestartObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundON"), gdjs.Level2Code.GDSoundONObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundOff"), gdjs.Level2Code.GDSoundOffObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPanelPlayObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDHomeObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDHomeObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDHomeObjects2[k] = gdjs.Level2Code.GDHomeObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDHomeObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDBackObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDBackObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDBackObjects2[k] = gdjs.Level2Code.GDBackObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDBackObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelObjects2[k] = gdjs.Level2Code.GDPanelObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayObjects2[k] = gdjs.Level2Code.GDPlayObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDSoundONObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDSoundONObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDSoundONObjects2[k] = gdjs.Level2Code.GDSoundONObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDSoundONObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDSoundOffObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDSoundOffObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDSoundOffObjects2[k] = gdjs.Level2Code.GDSoundOffObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDSoundOffObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelHomeObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelHomeObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelHomeObjects2[k] = gdjs.Level2Code.GDPanelHomeObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelHomeObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelResartObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelResartObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelResartObjects2[k] = gdjs.Level2Code.GDPanelResartObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelResartObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelPlayObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelPlayObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelPlayObjects2[k] = gdjs.Level2Code.GDPanelPlayObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelPlayObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDRestartObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDRestartObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDRestartObjects2[k] = gdjs.Level2Code.GDRestartObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDRestartObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26932748);
}
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("AnswerYes"), gdjs.Level2Code.GDAnswerYesObjects2);
gdjs.copyArray(runtimeScene.getObjects("AreYouSure"), gdjs.Level2Code.GDAreYouSureObjects2);
/* Reuse gdjs.Level2Code.GDBackObjects2 */
/* Reuse gdjs.Level2Code.GDHomeObjects2 */
/* Reuse gdjs.Level2Code.GDPanelObjects2 */
gdjs.copyArray(runtimeScene.getObjects("PanelAreYouSure"), gdjs.Level2Code.GDPanelAreYouSureObjects2);
/* Reuse gdjs.Level2Code.GDPanelHomeObjects2 */
/* Reuse gdjs.Level2Code.GDPanelPlayObjects2 */
/* Reuse gdjs.Level2Code.GDPanelResartObjects2 */
gdjs.copyArray(runtimeScene.getObjects("PanelYes"), gdjs.Level2Code.GDPanelYesObjects2);
/* Reuse gdjs.Level2Code.GDPlayObjects2 */
/* Reuse gdjs.Level2Code.GDRestartObjects2 */
/* Reuse gdjs.Level2Code.GDSoundONObjects2 */
/* Reuse gdjs.Level2Code.GDSoundOffObjects2 */
{gdjs.evtTools.runtimeScene.setTimeScale(runtimeScene, 1);
}
{for(var i = 0, len = gdjs.Level2Code.GDHomeObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDHomeObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDBackObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDBackObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDPanelObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDPlayObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDSoundONObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDSoundONObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDSoundOffObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDSoundOffObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDPanelHomeObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelHomeObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDPanelResartObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelResartObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDPanelPlayObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelPlayObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDRestartObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDRestartObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.Level2Code.GDPanelYesObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelYesObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDPanelAreYouSureObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelAreYouSureObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDAreYouSureObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDAreYouSureObjects2[i].hide();
}
for(var i = 0, len = gdjs.Level2Code.GDAnswerYesObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDAnswerYesObjects2[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.Level2Code.GDBackObjects2);
gdjs.copyArray(runtimeScene.getObjects("Home"), gdjs.Level2Code.GDHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("Panel"), gdjs.Level2Code.GDPanelObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelHome"), gdjs.Level2Code.GDPanelHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelPlay"), gdjs.Level2Code.GDPanelPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelResart"), gdjs.Level2Code.GDPanelResartObjects2);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.Level2Code.GDPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);
gdjs.copyArray(runtimeScene.getObjects("Restart"), gdjs.Level2Code.GDRestartObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundON"), gdjs.Level2Code.GDSoundONObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundOff"), gdjs.Level2Code.GDSoundOffObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPanelPlayObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDHomeObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDHomeObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDHomeObjects2[k] = gdjs.Level2Code.GDHomeObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDHomeObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDBackObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDBackObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDBackObjects2[k] = gdjs.Level2Code.GDBackObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDBackObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelObjects2[k] = gdjs.Level2Code.GDPanelObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayObjects2[k] = gdjs.Level2Code.GDPlayObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDSoundONObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDSoundONObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDSoundONObjects2[k] = gdjs.Level2Code.GDSoundONObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDSoundONObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDSoundOffObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDSoundOffObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDSoundOffObjects2[k] = gdjs.Level2Code.GDSoundOffObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDSoundOffObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelHomeObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelHomeObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelHomeObjects2[k] = gdjs.Level2Code.GDPanelHomeObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelHomeObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelResartObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelResartObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelResartObjects2[k] = gdjs.Level2Code.GDPanelResartObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelResartObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelPlayObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelPlayObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelPlayObjects2[k] = gdjs.Level2Code.GDPanelPlayObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelPlayObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDRestartObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDRestartObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDRestartObjects2[k] = gdjs.Level2Code.GDRestartObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDRestartObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getVariableNumber(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getVariables().getFromIndex(0)) <= 0 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26928820);
}
}
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level2", false);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.Level2Code.GDBackObjects2);
gdjs.copyArray(runtimeScene.getObjects("Home"), gdjs.Level2Code.GDHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("Panel"), gdjs.Level2Code.GDPanelObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelHome"), gdjs.Level2Code.GDPanelHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelPlay"), gdjs.Level2Code.GDPanelPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelResart"), gdjs.Level2Code.GDPanelResartObjects2);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.Level2Code.GDPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("Restart"), gdjs.Level2Code.GDRestartObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundON"), gdjs.Level2Code.GDSoundONObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundOff"), gdjs.Level2Code.GDSoundOffObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPanelResartObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDHomeObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDHomeObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDHomeObjects2[k] = gdjs.Level2Code.GDHomeObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDHomeObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDBackObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDBackObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDBackObjects2[k] = gdjs.Level2Code.GDBackObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDBackObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelObjects2[k] = gdjs.Level2Code.GDPanelObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayObjects2[k] = gdjs.Level2Code.GDPlayObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDSoundONObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDSoundONObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDSoundONObjects2[k] = gdjs.Level2Code.GDSoundONObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDSoundONObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDSoundOffObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDSoundOffObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDSoundOffObjects2[k] = gdjs.Level2Code.GDSoundOffObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDSoundOffObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelHomeObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelHomeObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelHomeObjects2[k] = gdjs.Level2Code.GDPanelHomeObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelHomeObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelResartObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelResartObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelResartObjects2[k] = gdjs.Level2Code.GDPanelResartObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelResartObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelPlayObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelPlayObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelPlayObjects2[k] = gdjs.Level2Code.GDPanelPlayObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelPlayObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDRestartObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDRestartObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDRestartObjects2[k] = gdjs.Level2Code.GDRestartObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDRestartObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26930060);
}
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level2", false);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pause"), gdjs.Level2Code.GDPauseObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPauseObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26923932);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.Level2Code.GDBackObjects2);
gdjs.copyArray(runtimeScene.getObjects("HelpArrow"), gdjs.Level2Code.GDHelpArrowObjects2);
gdjs.copyArray(runtimeScene.getObjects("Home"), gdjs.Level2Code.GDHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("Panel"), gdjs.Level2Code.GDPanelObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelHome"), gdjs.Level2Code.GDPanelHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelPlay"), gdjs.Level2Code.GDPanelPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelResart"), gdjs.Level2Code.GDPanelResartObjects2);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.Level2Code.GDPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("Restart"), gdjs.Level2Code.GDRestartObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundON"), gdjs.Level2Code.GDSoundONObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundOff"), gdjs.Level2Code.GDSoundOffObjects2);
{gdjs.evtTools.runtimeScene.setTimeScale(runtimeScene, 0);
}
{for(var i = 0, len = gdjs.Level2Code.GDHomeObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDHomeObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDBackObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDBackObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDPanelObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDPlayObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDSoundONObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDSoundONObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDSoundOffObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDSoundOffObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDPanelHomeObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelHomeObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDPanelResartObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelResartObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDPanelPlayObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelPlayObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDRestartObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDRestartObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDHelpArrowObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDHelpArrowObjects2[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.Level2Code.GDBackObjects2);
gdjs.copyArray(runtimeScene.getObjects("Home"), gdjs.Level2Code.GDHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("Panel"), gdjs.Level2Code.GDPanelObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelHome"), gdjs.Level2Code.GDPanelHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelPlay"), gdjs.Level2Code.GDPanelPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelResart"), gdjs.Level2Code.GDPanelResartObjects2);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.Level2Code.GDPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("Restart"), gdjs.Level2Code.GDRestartObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundON"), gdjs.Level2Code.GDSoundONObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundOff"), gdjs.Level2Code.GDSoundOffObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPanelHomeObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDHomeObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDHomeObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDHomeObjects2[k] = gdjs.Level2Code.GDHomeObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDHomeObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDBackObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDBackObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDBackObjects2[k] = gdjs.Level2Code.GDBackObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDBackObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelObjects2[k] = gdjs.Level2Code.GDPanelObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayObjects2[k] = gdjs.Level2Code.GDPlayObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDSoundONObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDSoundONObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDSoundONObjects2[k] = gdjs.Level2Code.GDSoundONObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDSoundONObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDSoundOffObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDSoundOffObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDSoundOffObjects2[k] = gdjs.Level2Code.GDSoundOffObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDSoundOffObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelHomeObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelHomeObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelHomeObjects2[k] = gdjs.Level2Code.GDPanelHomeObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelHomeObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelResartObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelResartObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelResartObjects2[k] = gdjs.Level2Code.GDPanelResartObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelResartObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelPlayObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelPlayObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelPlayObjects2[k] = gdjs.Level2Code.GDPanelPlayObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelPlayObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDRestartObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDRestartObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDRestartObjects2[k] = gdjs.Level2Code.GDRestartObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDRestartObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26925372);
}
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("AnswerYes"), gdjs.Level2Code.GDAnswerYesObjects2);
gdjs.copyArray(runtimeScene.getObjects("AreYouSure"), gdjs.Level2Code.GDAreYouSureObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelAreYouSure"), gdjs.Level2Code.GDPanelAreYouSureObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelYes"), gdjs.Level2Code.GDPanelYesObjects2);
{for(var i = 0, len = gdjs.Level2Code.GDPanelYesObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelYesObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDPanelAreYouSureObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelAreYouSureObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDAreYouSureObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDAreYouSureObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDAnswerYesObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDAnswerYesObjects2[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("AnswerYes"), gdjs.Level2Code.GDAnswerYesObjects2);
gdjs.copyArray(runtimeScene.getObjects("AreYouSure"), gdjs.Level2Code.GDAreYouSureObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelAreYouSure"), gdjs.Level2Code.GDPanelAreYouSureObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelYes"), gdjs.Level2Code.GDPanelYesObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPanelYesObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelYesObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelYesObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelYesObjects2[k] = gdjs.Level2Code.GDPanelYesObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelYesObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelAreYouSureObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelAreYouSureObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelAreYouSureObjects2[k] = gdjs.Level2Code.GDPanelAreYouSureObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelAreYouSureObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDAreYouSureObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDAreYouSureObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDAreYouSureObjects2[k] = gdjs.Level2Code.GDAreYouSureObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDAreYouSureObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDAnswerYesObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDAnswerYesObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDAnswerYesObjects2[k] = gdjs.Level2Code.GDAnswerYesObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDAnswerYesObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26941740);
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

gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.Level2Code.GDBackObjects2);
gdjs.copyArray(runtimeScene.getObjects("Home"), gdjs.Level2Code.GDHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("Panel"), gdjs.Level2Code.GDPanelObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelHome"), gdjs.Level2Code.GDPanelHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelPlay"), gdjs.Level2Code.GDPanelPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelResart"), gdjs.Level2Code.GDPanelResartObjects2);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.Level2Code.GDPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("Restart"), gdjs.Level2Code.GDRestartObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundON"), gdjs.Level2Code.GDSoundONObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundOff"), gdjs.Level2Code.GDSoundOffObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDSoundOffObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDHomeObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDHomeObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDHomeObjects2[k] = gdjs.Level2Code.GDHomeObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDHomeObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDBackObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDBackObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDBackObjects2[k] = gdjs.Level2Code.GDBackObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDBackObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelObjects2[k] = gdjs.Level2Code.GDPanelObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayObjects2[k] = gdjs.Level2Code.GDPlayObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDSoundONObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDSoundONObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDSoundONObjects2[k] = gdjs.Level2Code.GDSoundONObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDSoundONObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDSoundOffObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDSoundOffObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDSoundOffObjects2[k] = gdjs.Level2Code.GDSoundOffObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDSoundOffObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelHomeObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelHomeObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelHomeObjects2[k] = gdjs.Level2Code.GDPanelHomeObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelHomeObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelResartObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelResartObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelResartObjects2[k] = gdjs.Level2Code.GDPanelResartObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelResartObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelPlayObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelPlayObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelPlayObjects2[k] = gdjs.Level2Code.GDPanelPlayObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelPlayObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDRestartObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDRestartObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDRestartObjects2[k] = gdjs.Level2Code.GDRestartObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDRestartObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26942956);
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

gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.Level2Code.GDBackObjects2);
gdjs.copyArray(runtimeScene.getObjects("Home"), gdjs.Level2Code.GDHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("Panel"), gdjs.Level2Code.GDPanelObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelHome"), gdjs.Level2Code.GDPanelHomeObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelPlay"), gdjs.Level2Code.GDPanelPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("PanelResart"), gdjs.Level2Code.GDPanelResartObjects2);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.Level2Code.GDPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("Restart"), gdjs.Level2Code.GDRestartObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundON"), gdjs.Level2Code.GDSoundONObjects2);
gdjs.copyArray(runtimeScene.getObjects("SoundOff"), gdjs.Level2Code.GDSoundOffObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDSoundONObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDHomeObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDHomeObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDHomeObjects2[k] = gdjs.Level2Code.GDHomeObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDHomeObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDBackObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDBackObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDBackObjects2[k] = gdjs.Level2Code.GDBackObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDBackObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelObjects2[k] = gdjs.Level2Code.GDPanelObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayObjects2[k] = gdjs.Level2Code.GDPlayObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDSoundONObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDSoundONObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDSoundONObjects2[k] = gdjs.Level2Code.GDSoundONObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDSoundONObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDSoundOffObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDSoundOffObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDSoundOffObjects2[k] = gdjs.Level2Code.GDSoundOffObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDSoundOffObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelHomeObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelHomeObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelHomeObjects2[k] = gdjs.Level2Code.GDPanelHomeObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelHomeObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelResartObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelResartObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelResartObjects2[k] = gdjs.Level2Code.GDPanelResartObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelResartObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelPlayObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelPlayObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelPlayObjects2[k] = gdjs.Level2Code.GDPanelPlayObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelPlayObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDRestartObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDRestartObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDRestartObjects2[k] = gdjs.Level2Code.GDRestartObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDRestartObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26944156);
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
gdjs.copyArray(runtimeScene.getObjects("PlayerStats"), gdjs.Level2Code.GDPlayerStatsObjects2);
{for(var i = 0, len = gdjs.Level2Code.GDPlayerStatsObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayerStatsObjects2[i].setBBText("Stars: [color=#FFFF00]" + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(5))) + "[/color]" + "/5" + " | Enemies Defeated: [color=#FF0000]" + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(6))) + "[/color]");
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26947300);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelCompleted"), gdjs.Level2Code.GDLevelCompletedObjects2);
{for(var i = 0, len = gdjs.Level2Code.GDLevelCompletedObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDLevelCompletedObjects2[i].hide(false);
}
}
{gdjs.evtTools.runtimeScene.pauseTimer(runtimeScene, "Time");
}
{runtimeScene.getGame().getVariables().getFromIndex(4).add(gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSeconds(runtimeScene, "Time"));
}

{ //Subevents
gdjs.Level2Code.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Time"), gdjs.Level2Code.GDTimeObjects2);
{for(var i = 0, len = gdjs.Level2Code.GDTimeObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDTimeObjects2[i].setBBText("Time: " + gdjs.evtsExt__TimeFormatter__SecondsToHHMMSS.func(runtimeScene, gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSeconds(runtimeScene, "Time"), null) + "Min");
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Enemies_Defeated"), gdjs.Level2Code.GDEnemies_9595DefeatedObjects2);
{for(var i = 0, len = gdjs.Level2Code.GDEnemies_9595DefeatedObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemies_9595DefeatedObjects2[i].setBBText("Enemies Defeated: [b][color=#FF0000]" + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(6))) + "[/color]");
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Attemps"), gdjs.Level2Code.GDAttempsObjects2);
{for(var i = 0, len = gdjs.Level2Code.GDAttempsObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDAttempsObjects2[i].setBBText("Attempts: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(3))));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Damage_Taken"), gdjs.Level2Code.GDDamage_9595TakenObjects2);
{for(var i = 0, len = gdjs.Level2Code.GDDamage_9595TakenObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDDamage_9595TakenObjects2[i].setBBText("Damage Taken: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(13))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Attemps"), gdjs.Level2Code.GDAttempsObjects1);
gdjs.copyArray(runtimeScene.getObjects("Damage_Taken"), gdjs.Level2Code.GDDamage_9595TakenObjects1);
gdjs.copyArray(runtimeScene.getObjects("Enemies_Defeated"), gdjs.Level2Code.GDEnemies_9595DefeatedObjects1);
gdjs.copyArray(runtimeScene.getObjects("Header2"), gdjs.Level2Code.GDHeader2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Home2"), gdjs.Level2Code.GDHome2Objects1);
gdjs.copyArray(runtimeScene.getObjects("PanelDamageTaken"), gdjs.Level2Code.GDPanelDamageTakenObjects1);
gdjs.copyArray(runtimeScene.getObjects("PanelEnemiesDefeated"), gdjs.Level2Code.GDPanelEnemiesDefeatedObjects1);
gdjs.copyArray(runtimeScene.getObjects("PanelNextLevel"), gdjs.Level2Code.GDPanelNextLevelObjects1);
gdjs.copyArray(runtimeScene.getObjects("PanelResults"), gdjs.Level2Code.GDPanelResultsObjects1);
gdjs.copyArray(runtimeScene.getObjects("PanelTime"), gdjs.Level2Code.GDPanelTimeObjects1);
gdjs.copyArray(runtimeScene.getObjects("Play2"), gdjs.Level2Code.GDPlay2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Results"), gdjs.Level2Code.GDResultsObjects1);
gdjs.copyArray(runtimeScene.getObjects("Time"), gdjs.Level2Code.GDTimeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPanelNextLevelObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemies_9595DefeatedObjects1.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemies_9595DefeatedObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemies_9595DefeatedObjects1[k] = gdjs.Level2Code.GDEnemies_9595DefeatedObjects1[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemies_9595DefeatedObjects1.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDResultsObjects1.length;i<l;++i) {
    if ( gdjs.Level2Code.GDResultsObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDResultsObjects1[k] = gdjs.Level2Code.GDResultsObjects1[i];
        ++k;
    }
}
gdjs.Level2Code.GDResultsObjects1.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDTimeObjects1.length;i<l;++i) {
    if ( gdjs.Level2Code.GDTimeObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDTimeObjects1[k] = gdjs.Level2Code.GDTimeObjects1[i];
        ++k;
    }
}
gdjs.Level2Code.GDTimeObjects1.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDAttempsObjects1.length;i<l;++i) {
    if ( gdjs.Level2Code.GDAttempsObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDAttempsObjects1[k] = gdjs.Level2Code.GDAttempsObjects1[i];
        ++k;
    }
}
gdjs.Level2Code.GDAttempsObjects1.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDDamage_9595TakenObjects1.length;i<l;++i) {
    if ( gdjs.Level2Code.GDDamage_9595TakenObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDDamage_9595TakenObjects1[k] = gdjs.Level2Code.GDDamage_9595TakenObjects1[i];
        ++k;
    }
}
gdjs.Level2Code.GDDamage_9595TakenObjects1.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelTimeObjects1.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelTimeObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelTimeObjects1[k] = gdjs.Level2Code.GDPanelTimeObjects1[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelTimeObjects1.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelResultsObjects1.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelResultsObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelResultsObjects1[k] = gdjs.Level2Code.GDPanelResultsObjects1[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelResultsObjects1.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelEnemiesDefeatedObjects1.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelEnemiesDefeatedObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelEnemiesDefeatedObjects1[k] = gdjs.Level2Code.GDPanelEnemiesDefeatedObjects1[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelEnemiesDefeatedObjects1.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelDamageTakenObjects1.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelDamageTakenObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelDamageTakenObjects1[k] = gdjs.Level2Code.GDPanelDamageTakenObjects1[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelDamageTakenObjects1.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDHeader2Objects1.length;i<l;++i) {
    if ( gdjs.Level2Code.GDHeader2Objects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDHeader2Objects1[k] = gdjs.Level2Code.GDHeader2Objects1[i];
        ++k;
    }
}
gdjs.Level2Code.GDHeader2Objects1.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPanelNextLevelObjects1.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPanelNextLevelObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPanelNextLevelObjects1[k] = gdjs.Level2Code.GDPanelNextLevelObjects1[i];
        ++k;
    }
}
gdjs.Level2Code.GDPanelNextLevelObjects1.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlay2Objects1.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlay2Objects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlay2Objects1[k] = gdjs.Level2Code.GDPlay2Objects1[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlay2Objects1.length = k;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDHome2Objects1.length;i<l;++i) {
    if ( gdjs.Level2Code.GDHome2Objects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDHome2Objects1[k] = gdjs.Level2Code.GDHome2Objects1[i];
        ++k;
    }
}
gdjs.Level2Code.GDHome2Objects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26952364);
}
}
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Transition"), gdjs.Level2Code.GDTransitionObjects1);
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(1);
}
{for(var i = 0, len = gdjs.Level2Code.GDTransitionObjects1.length ;i < len;++i) {
    gdjs.Level2Code.GDTransitionObjects1[i].getBehavior("FlashTransitionPainter").PaintEffect("C8C8C8", 1, "Flash", "Forward", 225, null);
}
}

{ //Subevents
gdjs.Level2Code.eventsList2(runtimeScene);} //End of subevents
}

}


};gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDExplosion3Objects2Objects = Hashtable.newFrom({"Explosion3": gdjs.Level2Code.GDExplosion3Objects2});
gdjs.Level2Code.asyncCallback26955540 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Level2Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Explosion3"), gdjs.Level2Code.GDExplosion3Objects3);

{for(var i = 0, len = gdjs.Level2Code.GDExplosion3Objects3.length ;i < len;++i) {
    gdjs.Level2Code.GDExplosion3Objects3[i].deleteFromScene(runtimeScene);
}
}
gdjs.Level2Code.localVariables.length = 0;
}
gdjs.Level2Code.idToCallbackMap.set(26955540, gdjs.Level2Code.asyncCallback26955540);
gdjs.Level2Code.eventsList4 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Level2Code.localVariables);
for (const obj of gdjs.Level2Code.GDExplosion3Objects2) asyncObjectsList.addObject("Explosion3", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Level2Code.asyncCallback26955540(runtimeScene, asyncObjectsList)), 26955540, asyncObjectsList);
}
}

}


};gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDBulletObjects2Objects = Hashtable.newFrom({"Bullet": gdjs.Level2Code.GDBulletObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDGeneratorObjects2Objects = Hashtable.newFrom({"Generator": gdjs.Level2Code.GDGeneratorObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDShellObjects2Objects = Hashtable.newFrom({"Shell": gdjs.Level2Code.GDShellObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDGeneratorObjects2Objects = Hashtable.newFrom({"Generator": gdjs.Level2Code.GDGeneratorObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDExplosionObjects2Objects = Hashtable.newFrom({"Explosion": gdjs.Level2Code.GDExplosionObjects2});
gdjs.Level2Code.asyncCallback26958036 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Level2Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Explosion"), gdjs.Level2Code.GDExplosionObjects3);

{for(var i = 0, len = gdjs.Level2Code.GDExplosionObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDExplosionObjects3[i].deleteFromScene(runtimeScene);
}
}
gdjs.Level2Code.localVariables.length = 0;
}
gdjs.Level2Code.idToCallbackMap.set(26958036, gdjs.Level2Code.asyncCallback26958036);
gdjs.Level2Code.eventsList5 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Level2Code.localVariables);
for (const obj of gdjs.Level2Code.GDExplosionObjects2) asyncObjectsList.addObject("Explosion", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Level2Code.asyncCallback26958036(runtimeScene, asyncObjectsList)), 26958036, asyncObjectsList);
}
}

}


};gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDRightDirectionArrowChangerObjects2Objects = Hashtable.newFrom({"RightDirectionArrowChanger": gdjs.Level2Code.GDRightDirectionArrowChangerObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDDownDirectionArrowChangerObjects2Objects = Hashtable.newFrom({"DownDirectionArrowChanger": gdjs.Level2Code.GDDownDirectionArrowChangerObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDLeftDirectionArrowChangerObjects2Objects = Hashtable.newFrom({"LeftDirectionArrowChanger": gdjs.Level2Code.GDLeftDirectionArrowChangerObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects1Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects1});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDUpDirectionArrowChangerObjects1Objects = Hashtable.newFrom({"UpDirectionArrowChanger": gdjs.Level2Code.GDUpDirectionArrowChangerObjects1});
gdjs.Level2Code.eventsList6 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Generator"), gdjs.Level2Code.GDGeneratorObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDGeneratorObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDGeneratorObjects2[i].getVariableNumber(gdjs.Level2Code.GDGeneratorObjects2[i].getVariables().getFromIndex(0)) <= 0 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDGeneratorObjects2[k] = gdjs.Level2Code.GDGeneratorObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDGeneratorObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26954252);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDGeneratorObjects2 */
gdjs.Level2Code.GDExplosion3Objects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDExplosion3Objects2Objects, (( gdjs.Level2Code.GDGeneratorObjects2.length === 0 ) ? 0 :gdjs.Level2Code.GDGeneratorObjects2[0].getPointX("")), (( gdjs.Level2Code.GDGeneratorObjects2.length === 0 ) ? 0 :gdjs.Level2Code.GDGeneratorObjects2[0].getPointY("")), "");
}
{gdjs.evtTools.sound.playSound(runtimeScene, "JDSherbert - Pixel Explosions SFX Pack - Explosion (Large - 2).mp3", false, 70, 1);
}
{gdjs.evtsExt__CameraShake__SetDefaultShakingFrequency.func(runtimeScene, 30, null);
}
{gdjs.evtsExt__CameraShake__SetDefaultRotationAmplitude.func(runtimeScene, 5, null);
}
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 3, 0.1, 1, null);
}
{for(var i = 0, len = gdjs.Level2Code.GDGeneratorObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDGeneratorObjects2[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Level2Code.eventsList4(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bullet"), gdjs.Level2Code.GDBulletObjects2);
gdjs.copyArray(runtimeScene.getObjects("Generator"), gdjs.Level2Code.GDGeneratorObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDBulletObjects2Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDGeneratorObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDBulletObjects2 */
/* Reuse gdjs.Level2Code.GDGeneratorObjects2 */
{for(var i = 0, len = gdjs.Level2Code.GDGeneratorObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDGeneratorObjects2[i].returnVariable(gdjs.Level2Code.GDGeneratorObjects2[i].getVariables().getFromIndex(0)).sub(3);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDBulletObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDBulletObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Generator"), gdjs.Level2Code.GDGeneratorObjects2);
gdjs.copyArray(runtimeScene.getObjects("Shell"), gdjs.Level2Code.GDShellObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDShellObjects2Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDGeneratorObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDGeneratorObjects2 */
/* Reuse gdjs.Level2Code.GDShellObjects2 */
gdjs.Level2Code.GDExplosionObjects2.length = 0;

{for(var i = 0, len = gdjs.Level2Code.GDGeneratorObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDGeneratorObjects2[i].returnVariable(gdjs.Level2Code.GDGeneratorObjects2[i].getVariables().getFromIndex(0)).sub(15);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDExplosionObjects2Objects, (( gdjs.Level2Code.GDShellObjects2.length === 0 ) ? 0 :gdjs.Level2Code.GDShellObjects2[0].getPointX("")), (( gdjs.Level2Code.GDShellObjects2.length === 0 ) ? 0 :gdjs.Level2Code.GDShellObjects2[0].getPointY("")), "");
}
{for(var i = 0, len = gdjs.Level2Code.GDShellObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDShellObjects2[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Level2Code.eventsList5(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Arrow"), gdjs.Level2Code.GDArrowObjects2);
{for(var i = 0, len = gdjs.Level2Code.GDArrowObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDArrowObjects2[i].rotateTowardAngle(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(12)), 45, runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);
gdjs.copyArray(runtimeScene.getObjects("RightDirectionArrowChanger"), gdjs.Level2Code.GDRightDirectionArrowChangerObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDRightDirectionArrowChangerObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(90);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("DownDirectionArrowChanger"), gdjs.Level2Code.GDDownDirectionArrowChangerObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDDownDirectionArrowChangerObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(180);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("LeftDirectionArrowChanger"), gdjs.Level2Code.GDLeftDirectionArrowChangerObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDLeftDirectionArrowChangerObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(270);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects1);
gdjs.copyArray(runtimeScene.getObjects("UpDirectionArrowChanger"), gdjs.Level2Code.GDUpDirectionArrowChangerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects1Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDUpDirectionArrowChangerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(0);
}
}

}


};gdjs.Level2Code.eventsList7 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("EnemyHealthBar"), gdjs.Level2Code.GDEnemyHealthBarObjects1);
gdjs.copyArray(runtimeScene.getObjects("EnemySpawnCheckPoint"), gdjs.Level2Code.GDEnemySpawnCheckPointObjects1);
gdjs.copyArray(runtimeScene.getObjects("Enemy_spawner"), gdjs.Level2Code.GDEnemy_9595spawnerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Explosion3"), gdjs.Level2Code.GDExplosion3Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Enemy_tank_spawner");
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595spawnerObjects1.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595spawnerObjects1[i].hide();
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "DirectionLock");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "PathUpdate");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "EnemyShellFiring");
}
{for(var i = 0, len = gdjs.Level2Code.GDExplosion3Objects1.length ;i < len;++i) {
    gdjs.Level2Code.GDExplosion3Objects1[i].getBehavior("Scale").setScale(2.5);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects1.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects1[i].resetTimer("ShellFireRate");
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemyHealthBarObjects1.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemyHealthBarObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemySpawnCheckPointObjects1.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemySpawnCheckPointObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Level2Code.GDExplosion3Objects1.length ;i < len;++i) {
    gdjs.Level2Code.GDExplosion3Objects1[i].getBehavior("Scale").setScale(5);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Enemy_tank_spawnerhard");
}
}

}


};gdjs.Level2Code.eventsList8 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length !== 0 ? gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[0] : null), true, "Ground Layer", 0);
}
}

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.camera.clampCamera(runtimeScene, -104, -967, 2676, 1140, "Ground Layer", 0);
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


};gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDShellObjects2Objects = Hashtable.newFrom({"Shell": gdjs.Level2Code.GDShellObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDExplosionObjects2Objects = Hashtable.newFrom({"Explosion": gdjs.Level2Code.GDExplosionObjects2});
gdjs.Level2Code.asyncCallback26969804 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Level2Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Explosion"), gdjs.Level2Code.GDExplosionObjects3);

{for(var i = 0, len = gdjs.Level2Code.GDExplosionObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDExplosionObjects3[i].deleteFromScene(runtimeScene);
}
}
gdjs.Level2Code.localVariables.length = 0;
}
gdjs.Level2Code.idToCallbackMap.set(26969804, gdjs.Level2Code.asyncCallback26969804);
gdjs.Level2Code.eventsList9 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Level2Code.localVariables);
for (const obj of gdjs.Level2Code.GDExplosionObjects2) asyncObjectsList.addObject("Explosion", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Level2Code.asyncCallback26969804(runtimeScene, asyncObjectsList)), 26969804, asyncObjectsList);
}
}

}


};gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDShellObjects2Objects = Hashtable.newFrom({"Shell": gdjs.Level2Code.GDShellObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects2Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDExplosionObjects2Objects = Hashtable.newFrom({"Explosion": gdjs.Level2Code.GDExplosionObjects2});
gdjs.Level2Code.asyncCallback26971252 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Level2Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Explosion"), gdjs.Level2Code.GDExplosionObjects3);

{for(var i = 0, len = gdjs.Level2Code.GDExplosionObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDExplosionObjects3[i].deleteFromScene(runtimeScene);
}
}
gdjs.Level2Code.localVariables.length = 0;
}
gdjs.Level2Code.idToCallbackMap.set(26971252, gdjs.Level2Code.asyncCallback26971252);
gdjs.Level2Code.eventsList10 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Level2Code.localVariables);
for (const obj of gdjs.Level2Code.GDExplosionObjects2) asyncObjectsList.addObject("Explosion", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Level2Code.asyncCallback26971252(runtimeScene, asyncObjectsList)), 26971252, asyncObjectsList);
}
}

}


};gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDBulletObjects2Objects = Hashtable.newFrom({"Bullet": gdjs.Level2Code.GDBulletObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects2Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDBulletObjects2Objects = Hashtable.newFrom({"Bullet": gdjs.Level2Code.GDBulletObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDExplosion3Objects4Objects = Hashtable.newFrom({"Explosion3": gdjs.Level2Code.GDExplosion3Objects4});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595turretObjects4Objects = Hashtable.newFrom({"Enemy_tank_turret": gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemyHealthBarObjects4Objects = Hashtable.newFrom({"EnemyHealthBar": gdjs.Level2Code.GDEnemyHealthBarObjects4});
gdjs.Level2Code.asyncCallback26977924 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Level2Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Explosion3"), gdjs.Level2Code.GDExplosion3Objects5);

{for(var i = 0, len = gdjs.Level2Code.GDExplosion3Objects5.length ;i < len;++i) {
    gdjs.Level2Code.GDExplosion3Objects5[i].deleteFromScene(runtimeScene);
}
}
gdjs.Level2Code.localVariables.length = 0;
}
gdjs.Level2Code.idToCallbackMap.set(26977924, gdjs.Level2Code.asyncCallback26977924);
gdjs.Level2Code.eventsList11 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Level2Code.localVariables);
for (const obj of gdjs.Level2Code.GDExplosion3Objects4) asyncObjectsList.addObject("Explosion3", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Level2Code.asyncCallback26977924(runtimeScene, asyncObjectsList)), 26977924, asyncObjectsList);
}
}

}


};gdjs.Level2Code.eventsList12 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariableNumber(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(4)) <= 0 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("EnemyHealthBar"), gdjs.Level2Code.GDEnemyHealthBarObjects4);
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4 */
gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4);
gdjs.Level2Code.GDExplosion3Objects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDExplosion3Objects4Objects, (( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? 0 :gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getPointX("")), (( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? 0 :gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getPointY("")), "");
}
{gdjs.evtsExt__CameraShake__SetDefaultRotationAmplitude.func(runtimeScene, 0.5, null);
}
{gdjs.evtsExt__CameraShake__SetDefaultShakingFrequency.func(runtimeScene, 25, null);
}
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 1, 0.1, 0.2, null);
}
{gdjs.evtTools.sound.playSound(runtimeScene, "JDSherbert - Pixel Explosions SFX Pack - Explosion (Large - 2).mp3", false, 50, 1);
}
{gdjs.evtTools.linkedObjects.pickObjectsLinkedTo(runtimeScene, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595turretObjects4Objects, (gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length !== 0 ? gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0] : null), null);
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.linkedObjects.pickObjectsLinkedTo(runtimeScene, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemyHealthBarObjects4Objects, (gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length !== 0 ? gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0] : null), null);
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemyHealthBarObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemyHealthBarObjects4[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(6).add(1);
}

{ //Subevents
gdjs.Level2Code.eventsList11(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariableNumber(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(4)) <= 0 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = k;
if (isConditionTrue_0) {
}

}


};gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDExplosion3Objects2Objects = Hashtable.newFrom({"Explosion3": gdjs.Level2Code.GDExplosion3Objects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDGameOverObjects2Objects = Hashtable.newFrom({"GameOver": gdjs.Level2Code.GDGameOverObjects2});
gdjs.Level2Code.asyncCallback26980900 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Level2Code.localVariables);
gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.Level2Code.GDBackObjects3);
gdjs.copyArray(asyncObjectsList.getObjects("Explosion3"), gdjs.Level2Code.GDExplosion3Objects3);

gdjs.copyArray(runtimeScene.getObjects("Home"), gdjs.Level2Code.GDHomeObjects3);
gdjs.copyArray(runtimeScene.getObjects("Panel"), gdjs.Level2Code.GDPanelObjects3);
gdjs.copyArray(runtimeScene.getObjects("PanelHome"), gdjs.Level2Code.GDPanelHomeObjects3);
gdjs.copyArray(runtimeScene.getObjects("PanelPlay"), gdjs.Level2Code.GDPanelPlayObjects3);
gdjs.copyArray(runtimeScene.getObjects("PanelResart"), gdjs.Level2Code.GDPanelResartObjects3);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.Level2Code.GDPlayObjects3);
gdjs.copyArray(runtimeScene.getObjects("Restart"), gdjs.Level2Code.GDRestartObjects3);
gdjs.copyArray(runtimeScene.getObjects("SoundON"), gdjs.Level2Code.GDSoundONObjects3);
gdjs.copyArray(runtimeScene.getObjects("SoundOff"), gdjs.Level2Code.GDSoundOffObjects3);
{for(var i = 0, len = gdjs.Level2Code.GDExplosion3Objects3.length ;i < len;++i) {
    gdjs.Level2Code.GDExplosion3Objects3[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.runtimeScene.setTimeScale(runtimeScene, 0);
}
{for(var i = 0, len = gdjs.Level2Code.GDHomeObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDHomeObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDBackObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDBackObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDPanelObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDPlayObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDSoundONObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDSoundONObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDSoundOffObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDSoundOffObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDPanelHomeObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelHomeObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDPanelResartObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelResartObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDPanelPlayObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPanelPlayObjects3[i].hide(false);
}
for(var i = 0, len = gdjs.Level2Code.GDRestartObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDRestartObjects3[i].hide(false);
}
}
gdjs.Level2Code.localVariables.length = 0;
}
gdjs.Level2Code.idToCallbackMap.set(26980900, gdjs.Level2Code.asyncCallback26980900);
gdjs.Level2Code.eventsList13 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Level2Code.localVariables);
for (const obj of gdjs.Level2Code.GDExplosion3Objects2) asyncObjectsList.addObject("Explosion3", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Level2Code.asyncCallback26980900(runtimeScene, asyncObjectsList)), 26980900, asyncObjectsList);
}
}

}


};gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDShellObjects2Objects = Hashtable.newFrom({"Shell": gdjs.Level2Code.GDShellObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDTree1Objects2ObjectsGDgdjs_9546Level2Code_9546GDTree2Objects2ObjectsGDgdjs_9546Level2Code_9546GDTree1_95959595colour2Objects2ObjectsGDgdjs_9546Level2Code_9546GDRock1Objects2ObjectsGDgdjs_9546Level2Code_9546GDRock2Objects2ObjectsGDgdjs_9546Level2Code_9546GDTree2_95959595colour2Objects2ObjectsGDgdjs_9546Level2Code_9546GDDestroyed_95959595buldingsObjects2ObjectsGDgdjs_9546Level2Code_9546GDGeneratorObjects2ObjectsGDgdjs_9546Level2Code_9546GDWooding_95959595buildingObjects2ObjectsGDgdjs_9546Level2Code_9546GDWatchtowerObjects2ObjectsGDgdjs_9546Level2Code_9546GDBuilding_95959595HilicoperpadObjects2ObjectsGDgdjs_9546Level2Code_9546GDTentObjects2ObjectsGDgdjs_9546Level2Code_9546GDForifications1_95959595circleObjects2ObjectsGDgdjs_9546Level2Code_9546GDBuilding1Objects2ObjectsGDgdjs_9546Level2Code_9546GDBuilding2Objects2ObjectsGDgdjs_9546Level2Code_9546GDBuilding5Objects2ObjectsGDgdjs_9546Level2Code_9546GDMedCenterObjects2ObjectsGDgdjs_9546Level2Code_9546GDCommandCenterObjects2ObjectsGDgdjs_9546Level2Code_9546GDTent2Objects2ObjectsGDgdjs_9546Level2Code_9546GDTent3Objects2Objects = Hashtable.newFrom({"Tree1": gdjs.Level2Code.GDTree1Objects2, "Tree2": gdjs.Level2Code.GDTree2Objects2, "Tree1_colour2": gdjs.Level2Code.GDTree1_9595colour2Objects2, "Rock1": gdjs.Level2Code.GDRock1Objects2, "Rock2": gdjs.Level2Code.GDRock2Objects2, "Tree2_colour2": gdjs.Level2Code.GDTree2_9595colour2Objects2, "Destroyed_buldings": gdjs.Level2Code.GDDestroyed_9595buldingsObjects2, "Generator": gdjs.Level2Code.GDGeneratorObjects2, "Wooding_building": gdjs.Level2Code.GDWooding_9595buildingObjects2, "Watchtower": gdjs.Level2Code.GDWatchtowerObjects2, "Building_Hilicoperpad": gdjs.Level2Code.GDBuilding_9595HilicoperpadObjects2, "Tent": gdjs.Level2Code.GDTentObjects2, "Forifications1_circle": gdjs.Level2Code.GDForifications1_9595circleObjects2, "Building1": gdjs.Level2Code.GDBuilding1Objects2, "Building2": gdjs.Level2Code.GDBuilding2Objects2, "Building5": gdjs.Level2Code.GDBuilding5Objects2, "MedCenter": gdjs.Level2Code.GDMedCenterObjects2, "CommandCenter": gdjs.Level2Code.GDCommandCenterObjects2, "Tent2": gdjs.Level2Code.GDTent2Objects2, "Tent3": gdjs.Level2Code.GDTent3Objects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDExplosionObjects2Objects = Hashtable.newFrom({"Explosion": gdjs.Level2Code.GDExplosionObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDBulletObjects2Objects = Hashtable.newFrom({"Bullet": gdjs.Level2Code.GDBulletObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDTree1Objects2ObjectsGDgdjs_9546Level2Code_9546GDTree2Objects2ObjectsGDgdjs_9546Level2Code_9546GDTree1_95959595colour2Objects2ObjectsGDgdjs_9546Level2Code_9546GDRock1Objects2ObjectsGDgdjs_9546Level2Code_9546GDRock2Objects2ObjectsGDgdjs_9546Level2Code_9546GDTree2_95959595colour2Objects2ObjectsGDgdjs_9546Level2Code_9546GDDestroyed_95959595buldingsObjects2ObjectsGDgdjs_9546Level2Code_9546GDGeneratorObjects2ObjectsGDgdjs_9546Level2Code_9546GDWooding_95959595buildingObjects2ObjectsGDgdjs_9546Level2Code_9546GDWatchtowerObjects2ObjectsGDgdjs_9546Level2Code_9546GDBuilding_95959595HilicoperpadObjects2ObjectsGDgdjs_9546Level2Code_9546GDTentObjects2ObjectsGDgdjs_9546Level2Code_9546GDForifications1_95959595circleObjects2ObjectsGDgdjs_9546Level2Code_9546GDBuilding1Objects2ObjectsGDgdjs_9546Level2Code_9546GDBuilding2Objects2ObjectsGDgdjs_9546Level2Code_9546GDBuilding5Objects2ObjectsGDgdjs_9546Level2Code_9546GDMedCenterObjects2ObjectsGDgdjs_9546Level2Code_9546GDCommandCenterObjects2ObjectsGDgdjs_9546Level2Code_9546GDTent2Objects2ObjectsGDgdjs_9546Level2Code_9546GDTent3Objects2Objects = Hashtable.newFrom({"Tree1": gdjs.Level2Code.GDTree1Objects2, "Tree2": gdjs.Level2Code.GDTree2Objects2, "Tree1_colour2": gdjs.Level2Code.GDTree1_9595colour2Objects2, "Rock1": gdjs.Level2Code.GDRock1Objects2, "Rock2": gdjs.Level2Code.GDRock2Objects2, "Tree2_colour2": gdjs.Level2Code.GDTree2_9595colour2Objects2, "Destroyed_buldings": gdjs.Level2Code.GDDestroyed_9595buldingsObjects2, "Generator": gdjs.Level2Code.GDGeneratorObjects2, "Wooding_building": gdjs.Level2Code.GDWooding_9595buildingObjects2, "Watchtower": gdjs.Level2Code.GDWatchtowerObjects2, "Building_Hilicoperpad": gdjs.Level2Code.GDBuilding_9595HilicoperpadObjects2, "Tent": gdjs.Level2Code.GDTentObjects2, "Forifications1_circle": gdjs.Level2Code.GDForifications1_9595circleObjects2, "Building1": gdjs.Level2Code.GDBuilding1Objects2, "Building2": gdjs.Level2Code.GDBuilding2Objects2, "Building5": gdjs.Level2Code.GDBuilding5Objects2, "MedCenter": gdjs.Level2Code.GDMedCenterObjects2, "CommandCenter": gdjs.Level2Code.GDCommandCenterObjects2, "Tent2": gdjs.Level2Code.GDTent2Objects2, "Tent3": gdjs.Level2Code.GDTent3Objects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemyHealthBarObjects3Objects = Hashtable.newFrom({"EnemyHealthBar": gdjs.Level2Code.GDEnemyHealthBarObjects3});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4});
gdjs.Level2Code.eventsList14 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects4Objects, 600, true);
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.Level2Code.GDEnemyHealthBarObjects3, gdjs.Level2Code.GDEnemyHealthBarObjects4);

{for(var i = 0, len = gdjs.Level2Code.GDEnemyHealthBarObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemyHealthBarObjects4[i].hide();
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects4Objects, 400, false);
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.Level2Code.GDEnemyHealthBarObjects3, gdjs.Level2Code.GDEnemyHealthBarObjects4);

{for(var i = 0, len = gdjs.Level2Code.GDEnemyHealthBarObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemyHealthBarObjects4[i].hide(false);
}
}
}

}


};gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDStarObjects3Objects = Hashtable.newFrom({"Star": gdjs.Level2Code.GDStarObjects3});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects3Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3});
gdjs.Level2Code.eventsList15 = function(runtimeScene) {

};gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDHealthUpgradeObjects2Objects = Hashtable.newFrom({"HealthUpgrade": gdjs.Level2Code.GDHealthUpgradeObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDHealthUpgradeObjects2Objects = Hashtable.newFrom({"HealthUpgrade": gdjs.Level2Code.GDHealthUpgradeObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDHealthPickUpObjects2Objects = Hashtable.newFrom({"HealthPickUp": gdjs.Level2Code.GDHealthPickUpObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDHealthPickUp2Objects2Objects = Hashtable.newFrom({"HealthPickUp2": gdjs.Level2Code.GDHealthPickUp2Objects2});
gdjs.Level2Code.eventsList16 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);
gdjs.copyArray(runtimeScene.getObjects("Shell"), gdjs.Level2Code.GDShellObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDShellObjects2Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDShellObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDShellObjects2[i].getVariableNumber(gdjs.Level2Code.GDShellObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDShellObjects2[k] = gdjs.Level2Code.GDShellObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDShellObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2 */
/* Reuse gdjs.Level2Code.GDShellObjects2 */
gdjs.Level2Code.GDExplosionObjects2.length = 0;

{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].returnVariable(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getVariables().getFromIndex(0)).sub(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(13).add(10);
}
{gdjs.evtTools.sound.playSound(runtimeScene, "JDSherbert - Pixel Explosions SFX Pack - Explosion (Small - 2).mp3", false, 20, 1);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDExplosionObjects2Objects, (( gdjs.Level2Code.GDShellObjects2.length === 0 ) ? 0 :gdjs.Level2Code.GDShellObjects2[0].getPointX("")), (( gdjs.Level2Code.GDShellObjects2.length === 0 ) ? 0 :gdjs.Level2Code.GDShellObjects2[0].getPointY("")), "");
}
{for(var i = 0, len = gdjs.Level2Code.GDShellObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDShellObjects2[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Level2Code.eventsList9(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2);
gdjs.copyArray(runtimeScene.getObjects("Shell"), gdjs.Level2Code.GDShellObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDShellObjects2Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDShellObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDShellObjects2[i].getVariableNumber(gdjs.Level2Code.GDShellObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDShellObjects2[k] = gdjs.Level2Code.GDShellObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDShellObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2 */
/* Reuse gdjs.Level2Code.GDShellObjects2 */
gdjs.Level2Code.GDExplosionObjects2.length = 0;

{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2[i].getVariables().getFromIndex(4)).sub(15);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "JDSherbert - Pixel Explosions SFX Pack - Explosion (Small - 2).mp3", false, 20, 1);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDExplosionObjects2Objects, (( gdjs.Level2Code.GDShellObjects2.length === 0 ) ? 0 :gdjs.Level2Code.GDShellObjects2[0].getPointX("")), (( gdjs.Level2Code.GDShellObjects2.length === 0 ) ? 0 :gdjs.Level2Code.GDShellObjects2[0].getPointY("")), "");
}
{for(var i = 0, len = gdjs.Level2Code.GDShellObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDShellObjects2[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Level2Code.eventsList10(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bullet"), gdjs.Level2Code.GDBulletObjects2);
gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDBulletObjects2Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDBulletObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDBulletObjects2[i].getVariableNumber(gdjs.Level2Code.GDBulletObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDBulletObjects2[k] = gdjs.Level2Code.GDBulletObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDBulletObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDBulletObjects2 */
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2[i].getVariables().getFromIndex(4)).sub(3);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDBulletObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDBulletObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bullet"), gdjs.Level2Code.GDBulletObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDBulletObjects2Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDBulletObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDBulletObjects2[i].getVariableNumber(gdjs.Level2Code.GDBulletObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDBulletObjects2[k] = gdjs.Level2Code.GDBulletObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDBulletObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDBulletObjects2 */
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].returnVariable(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getVariables().getFromIndex(0)).sub(3);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDBulletObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDBulletObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2);

for (gdjs.Level2Code.forEachIndex3 = 0;gdjs.Level2Code.forEachIndex3 < gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2.length;++gdjs.Level2Code.forEachIndex3) {
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length = 0;


gdjs.Level2Code.forEachTemporary3 = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2[gdjs.Level2Code.forEachIndex3];
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.push(gdjs.Level2Code.forEachTemporary3);
let isConditionTrue_0 = false;
if (true) {

{ //Subevents: 
gdjs.Level2Code.eventsList12(runtimeScene);} //Subevents end.
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getVariableNumber(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getVariables().getFromIndex(0)) <= 0 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Player_tank_turrent"), gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects2);
gdjs.Level2Code.GDExplosion3Objects2.length = 0;

gdjs.Level2Code.GDGameOverObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDExplosion3Objects2Objects, (( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length === 0 ) ? 0 :gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[0].getPointX("")), (( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length === 0 ) ? 0 :gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[0].getPointY("")), "");
}
{gdjs.evtTools.sound.playSound(runtimeScene, "JDSherbert - Pixel Explosions SFX Pack - Explosion (Large - 2).mp3", false, 50, 1);
}
{gdjs.evtsExt__CameraShake__SetDefaultRotationAmplitude.func(runtimeScene, 2, null);
}
{gdjs.evtsExt__CameraShake__SetDefaultShakingFrequency.func(runtimeScene, 40, null);
}
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 1, 0.1, 0.2, null);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDGameOverObjects2Objects, (( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length === 0 ) ? 0 :gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[0].getPointX("")), (( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length === 0 ) ? 0 :gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[0].getPointY("")) - 100, "");
}
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects2[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(3).add(1);
}

{ //Subevents
gdjs.Level2Code.eventsList13(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Building1"), gdjs.Level2Code.GDBuilding1Objects2);
gdjs.copyArray(runtimeScene.getObjects("Building2"), gdjs.Level2Code.GDBuilding2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Building5"), gdjs.Level2Code.GDBuilding5Objects2);
gdjs.copyArray(runtimeScene.getObjects("Building_Hilicoperpad"), gdjs.Level2Code.GDBuilding_9595HilicoperpadObjects2);
gdjs.copyArray(runtimeScene.getObjects("CommandCenter"), gdjs.Level2Code.GDCommandCenterObjects2);
gdjs.copyArray(runtimeScene.getObjects("Destroyed_buldings"), gdjs.Level2Code.GDDestroyed_9595buldingsObjects2);
gdjs.copyArray(runtimeScene.getObjects("Forifications1_circle"), gdjs.Level2Code.GDForifications1_9595circleObjects2);
gdjs.copyArray(runtimeScene.getObjects("Generator"), gdjs.Level2Code.GDGeneratorObjects2);
gdjs.copyArray(runtimeScene.getObjects("MedCenter"), gdjs.Level2Code.GDMedCenterObjects2);
gdjs.copyArray(runtimeScene.getObjects("Rock1"), gdjs.Level2Code.GDRock1Objects2);
gdjs.copyArray(runtimeScene.getObjects("Rock2"), gdjs.Level2Code.GDRock2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Shell"), gdjs.Level2Code.GDShellObjects2);
gdjs.copyArray(runtimeScene.getObjects("Tent"), gdjs.Level2Code.GDTentObjects2);
gdjs.copyArray(runtimeScene.getObjects("Tent2"), gdjs.Level2Code.GDTent2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Tent3"), gdjs.Level2Code.GDTent3Objects2);
gdjs.copyArray(runtimeScene.getObjects("Tree1"), gdjs.Level2Code.GDTree1Objects2);
gdjs.copyArray(runtimeScene.getObjects("Tree1_colour2"), gdjs.Level2Code.GDTree1_9595colour2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Tree2"), gdjs.Level2Code.GDTree2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Tree2_colour2"), gdjs.Level2Code.GDTree2_9595colour2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Watchtower"), gdjs.Level2Code.GDWatchtowerObjects2);
gdjs.copyArray(runtimeScene.getObjects("Wooding_building"), gdjs.Level2Code.GDWooding_9595buildingObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDShellObjects2Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDTree1Objects2ObjectsGDgdjs_9546Level2Code_9546GDTree2Objects2ObjectsGDgdjs_9546Level2Code_9546GDTree1_95959595colour2Objects2ObjectsGDgdjs_9546Level2Code_9546GDRock1Objects2ObjectsGDgdjs_9546Level2Code_9546GDRock2Objects2ObjectsGDgdjs_9546Level2Code_9546GDTree2_95959595colour2Objects2ObjectsGDgdjs_9546Level2Code_9546GDDestroyed_95959595buldingsObjects2ObjectsGDgdjs_9546Level2Code_9546GDGeneratorObjects2ObjectsGDgdjs_9546Level2Code_9546GDWooding_95959595buildingObjects2ObjectsGDgdjs_9546Level2Code_9546GDWatchtowerObjects2ObjectsGDgdjs_9546Level2Code_9546GDBuilding_95959595HilicoperpadObjects2ObjectsGDgdjs_9546Level2Code_9546GDTentObjects2ObjectsGDgdjs_9546Level2Code_9546GDForifications1_95959595circleObjects2ObjectsGDgdjs_9546Level2Code_9546GDBuilding1Objects2ObjectsGDgdjs_9546Level2Code_9546GDBuilding2Objects2ObjectsGDgdjs_9546Level2Code_9546GDBuilding5Objects2ObjectsGDgdjs_9546Level2Code_9546GDMedCenterObjects2ObjectsGDgdjs_9546Level2Code_9546GDCommandCenterObjects2ObjectsGDgdjs_9546Level2Code_9546GDTent2Objects2ObjectsGDgdjs_9546Level2Code_9546GDTent3Objects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDShellObjects2 */
gdjs.Level2Code.GDExplosionObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDExplosionObjects2Objects, (( gdjs.Level2Code.GDShellObjects2.length === 0 ) ? 0 :gdjs.Level2Code.GDShellObjects2[0].getPointX("")), (( gdjs.Level2Code.GDShellObjects2.length === 0 ) ? 0 :gdjs.Level2Code.GDShellObjects2[0].getPointY("")), "");
}
{gdjs.evtTools.sound.playSound(runtimeScene, "JDSherbert - Pixel Explosions SFX Pack - Explosion (Small - 2).mp3", false, 13, 1);
}
{for(var i = 0, len = gdjs.Level2Code.GDShellObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDShellObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Building1"), gdjs.Level2Code.GDBuilding1Objects2);
gdjs.copyArray(runtimeScene.getObjects("Building2"), gdjs.Level2Code.GDBuilding2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Building5"), gdjs.Level2Code.GDBuilding5Objects2);
gdjs.copyArray(runtimeScene.getObjects("Building_Hilicoperpad"), gdjs.Level2Code.GDBuilding_9595HilicoperpadObjects2);
gdjs.copyArray(runtimeScene.getObjects("Bullet"), gdjs.Level2Code.GDBulletObjects2);
gdjs.copyArray(runtimeScene.getObjects("CommandCenter"), gdjs.Level2Code.GDCommandCenterObjects2);
gdjs.copyArray(runtimeScene.getObjects("Destroyed_buldings"), gdjs.Level2Code.GDDestroyed_9595buldingsObjects2);
gdjs.copyArray(runtimeScene.getObjects("Forifications1_circle"), gdjs.Level2Code.GDForifications1_9595circleObjects2);
gdjs.copyArray(runtimeScene.getObjects("Generator"), gdjs.Level2Code.GDGeneratorObjects2);
gdjs.copyArray(runtimeScene.getObjects("MedCenter"), gdjs.Level2Code.GDMedCenterObjects2);
gdjs.copyArray(runtimeScene.getObjects("Rock1"), gdjs.Level2Code.GDRock1Objects2);
gdjs.copyArray(runtimeScene.getObjects("Rock2"), gdjs.Level2Code.GDRock2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Tent"), gdjs.Level2Code.GDTentObjects2);
gdjs.copyArray(runtimeScene.getObjects("Tent2"), gdjs.Level2Code.GDTent2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Tent3"), gdjs.Level2Code.GDTent3Objects2);
gdjs.copyArray(runtimeScene.getObjects("Tree1"), gdjs.Level2Code.GDTree1Objects2);
gdjs.copyArray(runtimeScene.getObjects("Tree1_colour2"), gdjs.Level2Code.GDTree1_9595colour2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Tree2"), gdjs.Level2Code.GDTree2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Tree2_colour2"), gdjs.Level2Code.GDTree2_9595colour2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Watchtower"), gdjs.Level2Code.GDWatchtowerObjects2);
gdjs.copyArray(runtimeScene.getObjects("Wooding_building"), gdjs.Level2Code.GDWooding_9595buildingObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDBulletObjects2Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDTree1Objects2ObjectsGDgdjs_9546Level2Code_9546GDTree2Objects2ObjectsGDgdjs_9546Level2Code_9546GDTree1_95959595colour2Objects2ObjectsGDgdjs_9546Level2Code_9546GDRock1Objects2ObjectsGDgdjs_9546Level2Code_9546GDRock2Objects2ObjectsGDgdjs_9546Level2Code_9546GDTree2_95959595colour2Objects2ObjectsGDgdjs_9546Level2Code_9546GDDestroyed_95959595buldingsObjects2ObjectsGDgdjs_9546Level2Code_9546GDGeneratorObjects2ObjectsGDgdjs_9546Level2Code_9546GDWooding_95959595buildingObjects2ObjectsGDgdjs_9546Level2Code_9546GDWatchtowerObjects2ObjectsGDgdjs_9546Level2Code_9546GDBuilding_95959595HilicoperpadObjects2ObjectsGDgdjs_9546Level2Code_9546GDTentObjects2ObjectsGDgdjs_9546Level2Code_9546GDForifications1_95959595circleObjects2ObjectsGDgdjs_9546Level2Code_9546GDBuilding1Objects2ObjectsGDgdjs_9546Level2Code_9546GDBuilding2Objects2ObjectsGDgdjs_9546Level2Code_9546GDBuilding5Objects2ObjectsGDgdjs_9546Level2Code_9546GDMedCenterObjects2ObjectsGDgdjs_9546Level2Code_9546GDCommandCenterObjects2ObjectsGDgdjs_9546Level2Code_9546GDTent2Objects2ObjectsGDgdjs_9546Level2Code_9546GDTent3Objects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDBulletObjects2 */
{for(var i = 0, len = gdjs.Level2Code.GDBulletObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDBulletObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("PlayerHealthBar"), gdjs.Level2Code.GDPlayerHealthBarObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);
{for(var i = 0, len = gdjs.Level2Code.GDPlayerHealthBarObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayerHealthBarObjects2[i].SetValue((gdjs.RuntimeObject.getVariableNumber(((gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[0].getVariables()).getFromIndex(0))) / 10, null);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2);

for (gdjs.Level2Code.forEachIndex3 = 0;gdjs.Level2Code.forEachIndex3 < gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2.length;++gdjs.Level2Code.forEachIndex3) {
gdjs.copyArray(runtimeScene.getObjects("EnemyHealthBar"), gdjs.Level2Code.GDEnemyHealthBarObjects3);
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length = 0;


gdjs.Level2Code.forEachTemporary3 = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2[gdjs.Level2Code.forEachIndex3];
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.push(gdjs.Level2Code.forEachTemporary3);
let isConditionTrue_0 = false;
if (true) {
{gdjs.evtTools.linkedObjects.pickObjectsLinkedTo(runtimeScene, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemyHealthBarObjects3Objects, (gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length !== 0 ? gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[0] : null), null);
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemyHealthBarObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemyHealthBarObjects3[i].SetValue(((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[0].getVariables()).getFromIndex(4).getAsNumber(), null);
}
}

{ //Subevents: 
gdjs.Level2Code.eventsList14(runtimeScene);} //Subevents end.
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Star"), gdjs.Level2Code.GDStarObjects2);

for (gdjs.Level2Code.forEachIndex3 = 0;gdjs.Level2Code.forEachIndex3 < gdjs.Level2Code.GDStarObjects2.length;++gdjs.Level2Code.forEachIndex3) {
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3);
gdjs.Level2Code.GDStarObjects3.length = 0;


gdjs.Level2Code.forEachTemporary3 = gdjs.Level2Code.GDStarObjects2[gdjs.Level2Code.forEachIndex3];
gdjs.Level2Code.GDStarObjects3.push(gdjs.Level2Code.forEachTemporary3);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDStarObjects3Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects3Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26987636);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "universfield-video-game-bonus-323603.mp3", false, 60, 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(5).add(1);
}
{for(var i = 0, len = gdjs.Level2Code.GDStarObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDStarObjects3[i].deleteFromScene(runtimeScene);
}
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("HealthUpgrade"), gdjs.Level2Code.GDHealthUpgradeObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDHealthUpgradeObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getVariableNumber(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getVariables().getFromIndex(4)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDHealthUpgradeObjects2 */
gdjs.copyArray(runtimeScene.getObjects("PlayerHealthBar"), gdjs.Level2Code.GDPlayerHealthBarObjects2);
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].returnVariable(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getVariables().getFromIndex(3)).setNumber(150);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDPlayerHealthBarObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayerHealthBarObjects2[i].SetMaxValue(15, null);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDHealthUpgradeObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDHealthUpgradeObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("HealthUpgrade"), gdjs.Level2Code.GDHealthUpgradeObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDHealthUpgradeObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getVariableNumber(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getVariables().getFromIndex(4)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDHealthUpgradeObjects2 */
gdjs.copyArray(runtimeScene.getObjects("PlayerHealthBar"), gdjs.Level2Code.GDPlayerHealthBarObjects2);
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].returnVariable(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getVariables().getFromIndex(3)).setNumber(200);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDPlayerHealthBarObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayerHealthBarObjects2[i].SetMaxValue(20, null);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDHealthUpgradeObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDHealthUpgradeObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("HealthPickUp"), gdjs.Level2Code.GDHealthPickUpObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDHealthPickUpObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDHealthPickUpObjects2 */
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].returnVariable(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getVariables().getFromIndex(0)).add(50);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDHealthPickUpObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDHealthPickUpObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("HealthPickUp2"), gdjs.Level2Code.GDHealthPickUp2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects2Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDHealthPickUp2Objects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDHealthPickUp2Objects2 */
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].returnVariable(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getVariables().getFromIndex(0)).setNumber((gdjs.RuntimeObject.getVariableNumber(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getVariables().getFromIndex(3))));
}
}
{for(var i = 0, len = gdjs.Level2Code.GDHealthPickUp2Objects2.length ;i < len;++i) {
    gdjs.Level2Code.GDHealthPickUp2Objects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects1.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects1[i].getVariableNumber(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects1[i].getVariables().getFromIndex(0)) > (gdjs.RuntimeObject.getVariableNumber(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects1[i].getVariables().getFromIndex(3))) ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects1[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects1[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects1 */
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects1.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects1[i].returnVariable(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects1[i].getVariables().getFromIndex(0)).setNumber(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects1[i].getVariables().getFromIndex(3).getAsNumber());
}
}
}

}


};gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDTree1Objects3ObjectsGDgdjs_9546Level2Code_9546GDTree2Objects3ObjectsGDgdjs_9546Level2Code_9546GDTree1_95959595colour2Objects3ObjectsGDgdjs_9546Level2Code_9546GDRock1Objects3ObjectsGDgdjs_9546Level2Code_9546GDRock2Objects3ObjectsGDgdjs_9546Level2Code_9546GDTree2_95959595colour2Objects3ObjectsGDgdjs_9546Level2Code_9546GDDestroyed_95959595buldingsObjects3ObjectsGDgdjs_9546Level2Code_9546GDGeneratorObjects3ObjectsGDgdjs_9546Level2Code_9546GDWooding_95959595buildingObjects3ObjectsGDgdjs_9546Level2Code_9546GDWatchtowerObjects3ObjectsGDgdjs_9546Level2Code_9546GDBuilding_95959595HilicoperpadObjects3ObjectsGDgdjs_9546Level2Code_9546GDTentObjects3ObjectsGDgdjs_9546Level2Code_9546GDForifications1_95959595circleObjects3ObjectsGDgdjs_9546Level2Code_9546GDBuilding1Objects3ObjectsGDgdjs_9546Level2Code_9546GDBuilding2Objects3ObjectsGDgdjs_9546Level2Code_9546GDBuilding5Objects3ObjectsGDgdjs_9546Level2Code_9546GDMedCenterObjects3ObjectsGDgdjs_9546Level2Code_9546GDCommandCenterObjects3ObjectsGDgdjs_9546Level2Code_9546GDTent2Objects3ObjectsGDgdjs_9546Level2Code_9546GDTent3Objects3Objects = Hashtable.newFrom({"Tree1": gdjs.Level2Code.GDTree1Objects3, "Tree2": gdjs.Level2Code.GDTree2Objects3, "Tree1_colour2": gdjs.Level2Code.GDTree1_9595colour2Objects3, "Rock1": gdjs.Level2Code.GDRock1Objects3, "Rock2": gdjs.Level2Code.GDRock2Objects3, "Tree2_colour2": gdjs.Level2Code.GDTree2_9595colour2Objects3, "Destroyed_buldings": gdjs.Level2Code.GDDestroyed_9595buldingsObjects3, "Generator": gdjs.Level2Code.GDGeneratorObjects3, "Wooding_building": gdjs.Level2Code.GDWooding_9595buildingObjects3, "Watchtower": gdjs.Level2Code.GDWatchtowerObjects3, "Building_Hilicoperpad": gdjs.Level2Code.GDBuilding_9595HilicoperpadObjects3, "Tent": gdjs.Level2Code.GDTentObjects3, "Forifications1_circle": gdjs.Level2Code.GDForifications1_9595circleObjects3, "Building1": gdjs.Level2Code.GDBuilding1Objects3, "Building2": gdjs.Level2Code.GDBuilding2Objects3, "Building5": gdjs.Level2Code.GDBuilding5Objects3, "MedCenter": gdjs.Level2Code.GDMedCenterObjects3, "CommandCenter": gdjs.Level2Code.GDCommandCenterObjects3, "Tent2": gdjs.Level2Code.GDTent2Objects3, "Tent3": gdjs.Level2Code.GDTent3Objects3});
gdjs.Level2Code.asyncCallback27007356 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Level2Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4);

{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4[i].returnVariable(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4[i].getVariables().getFromIndex(6)).setBoolean(true);
}
}
gdjs.Level2Code.localVariables.length = 0;
}
gdjs.Level2Code.idToCallbackMap.set(27007356, gdjs.Level2Code.asyncCallback27007356);
gdjs.Level2Code.eventsList17 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Level2Code.localVariables);
for (const obj of gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3) asyncObjectsList.addObject("Player_Tank_body", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.5), (runtimeScene) => (gdjs.Level2Code.asyncCallback27007356(runtimeScene, asyncObjectsList)), 27007356, asyncObjectsList);
}
}

}


};gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDBulletObjects3Objects = Hashtable.newFrom({"Bullet": gdjs.Level2Code.GDBulletObjects3});
gdjs.Level2Code.eventsList18 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
/* Reuse gdjs.Level2Code.GDBulletObjects3 */
{for(var i = 0, len = gdjs.Level2Code.GDBulletObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDBulletObjects3[i].getBehavior("Scale").setScale(0.3);
}
}
}

}


};gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDShellObjects3Objects = Hashtable.newFrom({"Shell": gdjs.Level2Code.GDShellObjects3});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDBulletObjects3Objects = Hashtable.newFrom({"Bullet": gdjs.Level2Code.GDBulletObjects3});
gdjs.Level2Code.eventsList19 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
/* Reuse gdjs.Level2Code.GDBulletObjects3 */
{for(var i = 0, len = gdjs.Level2Code.GDBulletObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDBulletObjects3[i].getBehavior("Scale").setScale(0.3);
}
}
}

}


};gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDShellObjects3Objects = Hashtable.newFrom({"Shell": gdjs.Level2Code.GDShellObjects3});
gdjs.Level2Code.eventsList20 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Building1"), gdjs.Level2Code.GDBuilding1Objects3);
gdjs.copyArray(runtimeScene.getObjects("Building2"), gdjs.Level2Code.GDBuilding2Objects3);
gdjs.copyArray(runtimeScene.getObjects("Building5"), gdjs.Level2Code.GDBuilding5Objects3);
gdjs.copyArray(runtimeScene.getObjects("Building_Hilicoperpad"), gdjs.Level2Code.GDBuilding_9595HilicoperpadObjects3);
gdjs.copyArray(runtimeScene.getObjects("CommandCenter"), gdjs.Level2Code.GDCommandCenterObjects3);
gdjs.copyArray(runtimeScene.getObjects("Destroyed_buldings"), gdjs.Level2Code.GDDestroyed_9595buldingsObjects3);
gdjs.copyArray(runtimeScene.getObjects("EnemyHealthBar"), gdjs.Level2Code.GDEnemyHealthBarObjects3);
gdjs.copyArray(runtimeScene.getObjects("Forifications1_circle"), gdjs.Level2Code.GDForifications1_9595circleObjects3);
gdjs.copyArray(runtimeScene.getObjects("Generator"), gdjs.Level2Code.GDGeneratorObjects3);
gdjs.copyArray(runtimeScene.getObjects("MedCenter"), gdjs.Level2Code.GDMedCenterObjects3);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3);
gdjs.copyArray(runtimeScene.getObjects("Player_tank_turrent"), gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3);
gdjs.copyArray(runtimeScene.getObjects("Rock1"), gdjs.Level2Code.GDRock1Objects3);
gdjs.copyArray(runtimeScene.getObjects("Rock2"), gdjs.Level2Code.GDRock2Objects3);
gdjs.copyArray(runtimeScene.getObjects("Shell"), gdjs.Level2Code.GDShellObjects3);
gdjs.copyArray(runtimeScene.getObjects("Tent"), gdjs.Level2Code.GDTentObjects3);
gdjs.copyArray(runtimeScene.getObjects("Tent2"), gdjs.Level2Code.GDTent2Objects3);
gdjs.copyArray(runtimeScene.getObjects("Tent3"), gdjs.Level2Code.GDTent3Objects3);
gdjs.copyArray(runtimeScene.getObjects("Transition"), gdjs.Level2Code.GDTransitionObjects3);
gdjs.copyArray(runtimeScene.getObjects("Tree1"), gdjs.Level2Code.GDTree1Objects3);
gdjs.copyArray(runtimeScene.getObjects("Tree1_colour2"), gdjs.Level2Code.GDTree1_9595colour2Objects3);
gdjs.copyArray(runtimeScene.getObjects("Tree2"), gdjs.Level2Code.GDTree2Objects3);
gdjs.copyArray(runtimeScene.getObjects("Tree2_colour2"), gdjs.Level2Code.GDTree2_9595colour2Objects3);
gdjs.copyArray(runtimeScene.getObjects("Watchtower"), gdjs.Level2Code.GDWatchtowerObjects3);
gdjs.copyArray(runtimeScene.getObjects("Wooding_building"), gdjs.Level2Code.GDWooding_9595buildingObjects3);
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3[i].setY((( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length === 0 ) ? 0 :gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[0].getPointY("")));
}
}
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3[i].setX((( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length === 0 ) ? 0 :gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[0].getPointX("")));
}
}
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].separateFromObjectsList(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDTree1Objects3ObjectsGDgdjs_9546Level2Code_9546GDTree2Objects3ObjectsGDgdjs_9546Level2Code_9546GDTree1_95959595colour2Objects3ObjectsGDgdjs_9546Level2Code_9546GDRock1Objects3ObjectsGDgdjs_9546Level2Code_9546GDRock2Objects3ObjectsGDgdjs_9546Level2Code_9546GDTree2_95959595colour2Objects3ObjectsGDgdjs_9546Level2Code_9546GDDestroyed_95959595buldingsObjects3ObjectsGDgdjs_9546Level2Code_9546GDGeneratorObjects3ObjectsGDgdjs_9546Level2Code_9546GDWooding_95959595buildingObjects3ObjectsGDgdjs_9546Level2Code_9546GDWatchtowerObjects3ObjectsGDgdjs_9546Level2Code_9546GDBuilding_95959595HilicoperpadObjects3ObjectsGDgdjs_9546Level2Code_9546GDTentObjects3ObjectsGDgdjs_9546Level2Code_9546GDForifications1_95959595circleObjects3ObjectsGDgdjs_9546Level2Code_9546GDBuilding1Objects3ObjectsGDgdjs_9546Level2Code_9546GDBuilding2Objects3ObjectsGDgdjs_9546Level2Code_9546GDBuilding5Objects3ObjectsGDgdjs_9546Level2Code_9546GDMedCenterObjects3ObjectsGDgdjs_9546Level2Code_9546GDCommandCenterObjects3ObjectsGDgdjs_9546Level2Code_9546GDTent2Objects3ObjectsGDgdjs_9546Level2Code_9546GDTent3Objects3Objects, false);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDShellObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDShellObjects3[i].getBehavior("Scale").setScale(0.5);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemyHealthBarObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemyHealthBarObjects3[i].getBehavior("Resizable").setSize(90, 17);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDTransitionObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDTransitionObjects3[i].setX((( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length === 0 ) ? 0 :gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[0].getPointX("")));
}
}
{for(var i = 0, len = gdjs.Level2Code.GDTransitionObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDTransitionObjects3[i].setY((( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length === 0 ) ? 0 :gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[0].getPointY("")));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Player_tank_turrent"), gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3);
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3[i].getBehavior("Animation").setAnimationIndex(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_tank_turrent"), gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3.length === 0 ) ? 0 :gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3[0].getAngleToPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0))) > 165);
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3 */
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(gdjs.evtTools.common.mod(Math.round((( gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3.length === 0 ) ? 0 :gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3[0].getAngleToPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0))) / 45) + 8, 8));
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_tank_turrent"), gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3.length === 0 ) ? 0 :gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3[0].getAngleToPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0))) < 150);
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3 */
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(gdjs.evtTools.common.mod(Math.round((( gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3.length === 0 ) ? 0 :gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3[0].getAngleToPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0))) / 45) + 8, 8));
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_tank_turrent"), gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3[i].getBehavior("Animation").getAnimationIndex() != gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3[k] = gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3 */
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3[i].getBehavior("Animation").setAnimationIndex(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)));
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

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].getVariableBoolean(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].getVariables().getFromIndex(1), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3 */
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].returnVariable(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].getVariables().getFromIndex(5)).add(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].getVariableBoolean(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].getVariables().getFromIndex(1), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].getVariableBoolean(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].getVariables().getFromIndex(6), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3 */
{gdjs.evtTools.sound.playSound(runtimeScene, "762x39 Spray MP3 (mp3cut.net).mp3", false, 35, 1);
}
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].returnVariable(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].getVariables().getFromIndex(6)).setBoolean(false);
}
}

{ //Subevents
gdjs.Level2Code.eventsList17(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].getVariableNumber(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].getVariables().getFromIndex(5)) >= 4 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3 */
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].returnVariable(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].getVariables().getFromIndex(1)).setBoolean(false);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].returnVariable(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].getVariables().getFromIndex(5)).setNumber(0);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].resetTimer("BulletCoolDown");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].getVariableBoolean(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].getVariables().getFromIndex(1), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].getTimerElapsedTimeInSecondsOrNaN("BulletCoolDown") >= 3 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3 */
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].returnVariable(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].getVariables().getFromIndex(1)).setBoolean(true);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].removeTimer("BulletCoolDown");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].getVariableBoolean(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].getVariables().getFromIndex(1), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() == 1);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player_tank_turrent"), gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3);
gdjs.Level2Code.GDBulletObjects3.length = 0;

{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3[i].getBehavior("FireBullet").Fire((gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3[i].getPointX("Shooting_point")), (gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3[i].getPointY("Shooting_point")), gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDBulletObjects3Objects, gdjs.evtTools.common.mod(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) * 45 + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)) + 360, 360), 300, null);
}
}

{ //Subevents
gdjs.Level2Code.eventsList18(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].getTimerElapsedTimeInSecondsOrNaN("ShellFireRate") >= 5 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() == 1);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Bullet"), gdjs.Level2Code.GDBulletObjects3);
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3 */
gdjs.copyArray(runtimeScene.getObjects("Player_tank_turrent"), gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3);
gdjs.Level2Code.GDShellObjects3.length = 0;

{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3[i].getBehavior("FireBullet").Fire((gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3[i].getPointX("Shooting_point")), (gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3[i].getPointY("Shooting_point")), gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDShellObjects3Objects, gdjs.evtTools.common.mod(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) * 45 + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)) + 360, 360), 300, null);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDBulletObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDBulletObjects3[i].getBehavior("Scale").setScale(0.01);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].resetTimer("ShellFireRate");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].getVariableBoolean(gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].getVariables().getFromIndex(1), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() == 2);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player_tank_turrent"), gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3);
gdjs.Level2Code.GDBulletObjects3.length = 0;

{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3[i].getBehavior("FireBullet").FireTowardPosition((gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3[i].getPointX("Shooting_point")), (gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3[i].getPointY("Shooting_point")), gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDBulletObjects3Objects, gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), 300, null);
}
}

{ //Subevents
gdjs.Level2Code.eventsList19(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].getTimerElapsedTimeInSecondsOrNaN("ShellFireRate") >= 5 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() == 2);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3 */
gdjs.copyArray(runtimeScene.getObjects("Player_tank_turrent"), gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3);
gdjs.Level2Code.GDShellObjects3.length = 0;

{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3[i].getBehavior("FireBullet").FireTowardPosition((gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3[i].getPointX("Shooting_point")), (gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3[i].getPointY("Shooting_point")), gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDShellObjects3Objects, gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), 300, null);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[i].resetTimer("ShellFireRate");
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};gdjs.Level2Code.eventsList21 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").isUsingControl("Left") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("Animation").setAnimationName("left");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").isUsingControl("Up") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("Animation").setAnimationName("up");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").isUsingControl("Down") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("Animation").setAnimationName("down");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").isUsingControl("Right") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("Animation").setAnimationName("right");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").isUsingControl("Left") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").isUsingControl("Up") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("Animation").setAnimationName("left-up");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").isUsingControl("Right") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").isUsingControl("Up") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("Animation").setAnimationName("right-up");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").isUsingControl("Left") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").isUsingControl("Down") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("Animation").setAnimationName("left-down");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").isUsingControl("Right") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").isUsingControl("Down") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[k] = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2 */
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("Animation").setAnimationName("right-down");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").simulateControl("Up");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").simulateControl("Left");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "s");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").simulateControl("Down");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").simulateControl("Right");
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
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").simulateControl("Up");
}
}
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").simulateControl("Left");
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
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").simulateControl("Up");
}
}
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").simulateControl("Right");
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
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2);
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").simulateControl("Down");
}
}
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2[i].getBehavior("TopDownMovement").simulateControl("Right");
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
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects1);
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects1.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects1[i].getBehavior("TopDownMovement").simulateControl("Down");
}
}
{for(var i = 0, len = gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects1.length ;i < len;++i) {
    gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects1[i].getBehavior("TopDownMovement").simulateControl("Left");
}
}
}

}


};gdjs.Level2Code.eventsList22 = function(runtimeScene) {

{


gdjs.Level2Code.eventsList20(runtimeScene);
}


{


gdjs.Level2Code.eventsList21(runtimeScene);
}


};gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects3Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDSpawnStarterObjects3Objects = Hashtable.newFrom({"SpawnStarter": gdjs.Level2Code.GDSpawnStarterObjects3});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595spawnerObjects3Objects = Hashtable.newFrom({"Enemy_spawner": gdjs.Level2Code.GDEnemy_9595spawnerObjects3});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects3Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595turretObjects3Objects = Hashtable.newFrom({"Enemy_tank_turret": gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemyHealthBarObjects3Objects = Hashtable.newFrom({"EnemyHealthBar": gdjs.Level2Code.GDEnemyHealthBarObjects3});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects3Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDHardSpawnStarterObjects3Objects = Hashtable.newFrom({"HardSpawnStarter": gdjs.Level2Code.GDHardSpawnStarterObjects3});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDHard_95959595Tank_95959595SpawnerObjects3Objects = Hashtable.newFrom({"Hard_Tank_Spawner": gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects3});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects3Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595turretObjects3Objects = Hashtable.newFrom({"Enemy_tank_turret": gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemyHealthBarObjects3Objects = Hashtable.newFrom({"EnemyHealthBar": gdjs.Level2Code.GDEnemyHealthBarObjects3});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects3Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDBossSpawnStarterObjects3Objects = Hashtable.newFrom({"BossSpawnStarter": gdjs.Level2Code.GDBossSpawnStarterObjects3});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595turretObjects4Objects = Hashtable.newFrom({"Enemy_tank_turret": gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemyHealthBarObjects4Objects = Hashtable.newFrom({"EnemyHealthBar": gdjs.Level2Code.GDEnemyHealthBarObjects4});
gdjs.Level2Code.eventsList23 = function(runtimeScene) {

};gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595turretObjects4Objects = Hashtable.newFrom({"Enemy_tank_turret": gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4});
gdjs.Level2Code.eventsList24 = function(runtimeScene) {

};gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595turretObjects4Objects = Hashtable.newFrom({"Enemy_tank_turret": gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemyHealthBarObjects4Objects = Hashtable.newFrom({"EnemyHealthBar": gdjs.Level2Code.GDEnemyHealthBarObjects4});
gdjs.Level2Code.eventsList25 = function(runtimeScene) {

};gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects3Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemyHealthBarObjects3Objects = Hashtable.newFrom({"EnemyHealthBar": gdjs.Level2Code.GDEnemyHealthBarObjects3});
gdjs.Level2Code.eventsList26 = function(runtimeScene) {

};gdjs.Level2Code.eventsList27 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3);
gdjs.copyArray(runtimeScene.getObjects("SpawnStarter"), gdjs.Level2Code.GDSpawnStarterObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects3Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDSpawnStarterObjects3Objects, false, runtimeScene, false);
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
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() < 7);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(8).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Enemy_spawner"), gdjs.Level2Code.GDEnemy_9595spawnerObjects3);
gdjs.Level2Code.GDEnemyHealthBarObjects3.length = 0;

gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length = 0;

gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = 0;

{gdjs.evtTools.object.pickRandomObject(runtimeScene, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595spawnerObjects3Objects);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects3Objects, (( gdjs.Level2Code.GDEnemy_9595spawnerObjects3.length === 0 ) ? 0 :gdjs.Level2Code.GDEnemy_9595spawnerObjects3[0].getPointX("")), (( gdjs.Level2Code.GDEnemy_9595spawnerObjects3.length === 0 ) ? 0 :gdjs.Level2Code.GDEnemy_9595spawnerObjects3[0].getPointY("")), "");
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getVariables().getFromIndex(0)).setNumber((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getPointX("")));
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getVariables().getFromIndex(1)).setNumber((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getPointY("")));
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getVariables().getFromIndex(4)).setNumber(50);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595turretObjects3Objects, (( gdjs.Level2Code.GDEnemy_9595spawnerObjects3.length === 0 ) ? 0 :gdjs.Level2Code.GDEnemy_9595spawnerObjects3[0].getPointX("")), (( gdjs.Level2Code.GDEnemy_9595spawnerObjects3.length === 0 ) ? 0 :gdjs.Level2Code.GDEnemy_9595spawnerObjects3[0].getPointY("")), "");
}
{gdjs.evtTools.linkedObjects.linkObjects(runtimeScene, (gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length !== 0 ? gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[0] : null), (gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length !== 0 ? gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[0] : null));
}
{runtimeScene.getScene().getVariables().getFromIndex(4).add(1);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemyHealthBarObjects3Objects, (( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length === 0 ) ? 0 :gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[0].getPointX("HealthBar")) - 53, (( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length === 0 ) ? 0 :gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[0].getPointY("HealthBar")) - 20, "");
}
{gdjs.evtTools.linkedObjects.linkObjects(runtimeScene, (gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length !== 0 ? gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[0] : null), (gdjs.Level2Code.GDEnemyHealthBarObjects3.length !== 0 ? gdjs.Level2Code.GDEnemyHealthBarObjects3[0] : null));
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].resetTimer("PathUpdate");
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].resetTimer("ShellFireRate");
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Enemy_tank_spawner");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("HardSpawnStarter"), gdjs.Level2Code.GDHardSpawnStarterObjects3);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects3Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDHardSpawnStarterObjects3Objects, false, runtimeScene, false);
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
gdjs.copyArray(runtimeScene.getObjects("Hard_Tank_Spawner"), gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects3);
gdjs.Level2Code.GDEnemyHealthBarObjects3.length = 0;

gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length = 0;

gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = 0;

{gdjs.evtTools.object.pickRandomObject(runtimeScene, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDHard_95959595Tank_95959595SpawnerObjects3Objects);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects3Objects, (( gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects3.length === 0 ) ? 0 :gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects3[0].getPointX("")), (( gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects3.length === 0 ) ? 0 :gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects3[0].getPointY("")), "");
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getVariables().getFromIndex(0)).setNumber((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getPointX("")));
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getVariables().getFromIndex(1)).setNumber((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getPointY("")));
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getVariables().getFromIndex(5)).setString("HardPathfindingEnemy");
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getVariables().getFromIndex(4)).setNumber(85);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595turretObjects3Objects, (( gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects3.length === 0 ) ? 0 :gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects3[0].getPointX("")), (( gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects3.length === 0 ) ? 0 :gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects3[0].getPointY("")), "");
}
{gdjs.evtTools.linkedObjects.linkObjects(runtimeScene, (gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length !== 0 ? gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[0] : null), (gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length !== 0 ? gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[0] : null));
}
{runtimeScene.getScene().getVariables().getFromIndex(7).add(1);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Enemy_tank_spawnerhard");
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].resetTimer("ShellFireRate");
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].resetTimer("PathUpdate");
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemyHealthBarObjects3Objects, (( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length === 0 ) ? 0 :gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[0].getPointX("HealthBar")) - 53, (( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length === 0 ) ? 0 :gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[0].getPointY("HealthBar")) - 20, "");
}
{gdjs.evtTools.linkedObjects.linkObjects(runtimeScene, (gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length !== 0 ? gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[0] : null), (gdjs.Level2Code.GDEnemyHealthBarObjects3.length !== 0 ? gdjs.Level2Code.GDEnemyHealthBarObjects3[0] : null));
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemyHealthBarObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemyHealthBarObjects3[i].SetMaxValue(85, null);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BossSpawnStarter"), gdjs.Level2Code.GDBossSpawnStarterObjects3);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects3Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDBossSpawnStarterObjects3Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(10).setBoolean(true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ExtraEnemySpawner"), gdjs.Level2Code.GDExtraEnemySpawnerObjects3);

for (gdjs.Level2Code.forEachIndex4 = 0;gdjs.Level2Code.forEachIndex4 < gdjs.Level2Code.GDExtraEnemySpawnerObjects3.length;++gdjs.Level2Code.forEachIndex4) {
gdjs.Level2Code.GDEnemyHealthBarObjects4.length = 0;

gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = 0;

gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length = 0;

gdjs.Level2Code.GDExtraEnemySpawnerObjects4.length = 0;


gdjs.Level2Code.forEachTemporary4 = gdjs.Level2Code.GDExtraEnemySpawnerObjects3[gdjs.Level2Code.forEachIndex4];
gdjs.Level2Code.GDExtraEnemySpawnerObjects4.push(gdjs.Level2Code.forEachTemporary4);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(10).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(27051700);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects4Objects, (( gdjs.Level2Code.GDExtraEnemySpawnerObjects4.length === 0 ) ? 0 :gdjs.Level2Code.GDExtraEnemySpawnerObjects4[0].getPointX("")), (( gdjs.Level2Code.GDExtraEnemySpawnerObjects4.length === 0 ) ? 0 :gdjs.Level2Code.GDExtraEnemySpawnerObjects4[0].getPointY("")), "");
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(0)).setNumber((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getPointX("")));
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(1)).setNumber((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getPointY("")));
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(5)).setString("PathFinding");
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(4)).setNumber(50);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595turretObjects4Objects, (( gdjs.Level2Code.GDExtraEnemySpawnerObjects4.length === 0 ) ? 0 :gdjs.Level2Code.GDExtraEnemySpawnerObjects4[0].getPointX("")), (( gdjs.Level2Code.GDExtraEnemySpawnerObjects4.length === 0 ) ? 0 :gdjs.Level2Code.GDExtraEnemySpawnerObjects4[0].getPointY("")), "");
}
{gdjs.evtTools.linkedObjects.linkObjects(runtimeScene, (gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length !== 0 ? gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0] : null), (gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length !== 0 ? gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[0] : null));
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].resetTimer("ShellFireRate");
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].resetTimer("PathUpdate");
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemyHealthBarObjects4Objects, (( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? 0 :gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getPointX("HealthBar")) - 53, (( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? 0 :gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getPointY("HealthBar")) - 20, "");
}
{gdjs.evtTools.linkedObjects.linkObjects(runtimeScene, (gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length !== 0 ? gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0] : null), (gdjs.Level2Code.GDEnemyHealthBarObjects4.length !== 0 ? gdjs.Level2Code.GDEnemyHealthBarObjects4[0] : null));
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemyHealthBarObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemyHealthBarObjects4[i].SetMaxValue(50, null);
}
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3);

for (gdjs.Level2Code.forEachIndex4 = 0;gdjs.Level2Code.forEachIndex4 < gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length;++gdjs.Level2Code.forEachIndex4) {
gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4);
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = 0;


gdjs.Level2Code.forEachTemporary4 = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[gdjs.Level2Code.forEachIndex4];
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.push(gdjs.Level2Code.forEachTemporary4);
let isConditionTrue_0 = false;
if (true) {
{gdjs.evtTools.linkedObjects.pickObjectsLinkedTo(runtimeScene, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595turretObjects4Objects, (gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length !== 0 ? gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0] : null), null);
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].setX((( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? 0 :gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getPointX("")));
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].setY((( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? 0 :gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getPointY("")));
}
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3);

for (gdjs.Level2Code.forEachIndex4 = 0;gdjs.Level2Code.forEachIndex4 < gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length;++gdjs.Level2Code.forEachIndex4) {
gdjs.copyArray(runtimeScene.getObjects("EnemyHealthBar"), gdjs.Level2Code.GDEnemyHealthBarObjects4);
gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4);
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = 0;


gdjs.Level2Code.forEachTemporary4 = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[gdjs.Level2Code.forEachIndex4];
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.push(gdjs.Level2Code.forEachTemporary4);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.linkedObjects.pickObjectsLinkedTo(runtimeScene, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595turretObjects4Objects, (gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length !== 0 ? gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0] : null), null);
if (isConditionTrue_0) {
{gdjs.evtTools.linkedObjects.pickObjectsLinkedTo(runtimeScene, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemyHealthBarObjects4Objects, (gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length !== 0 ? gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0] : null), null);
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemyHealthBarObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemyHealthBarObjects4[i].setX((( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? 0 :gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getPointX("HealthBar")) - 53);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemyHealthBarObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemyHealthBarObjects4[i].setY((( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? 0 :gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getPointY("HealthBar")) - 20);
}
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2);

for (gdjs.Level2Code.forEachIndex3 = 0;gdjs.Level2Code.forEachIndex3 < gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2.length;++gdjs.Level2Code.forEachIndex3) {
gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3);
gdjs.Level2Code.GDEnemyHealthBarObjects3.length = 0;

gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = 0;


gdjs.Level2Code.forEachTemporary3 = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2[gdjs.Level2Code.forEachIndex3];
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.push(gdjs.Level2Code.forEachTemporary3);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.object.pickNearestObject(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects3Objects, (( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length === 0 ) ? 0 :gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[0].getPointX("")), (( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length === 0 ) ? 0 :gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[0].getPointY("")));
}
{gdjs.evtTools.linkedObjects.linkObjects(runtimeScene, (gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length !== 0 ? gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[0] : null), (gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length !== 0 ? gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[0] : null));
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getVariables().getFromIndex(5)).setString("Non-Pathfinding");
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getVariables().getFromIndex(4)).setNumber(50);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].resetTimer("ShellFireRate");
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemyHealthBarObjects3Objects, (( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length === 0 ) ? 0 :gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[0].getPointX("HealthBar")), (( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length === 0 ) ? 0 :gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[0].getPointY("HealthBar")), "");
}
{gdjs.evtTools.linkedObjects.linkObjects(runtimeScene, (gdjs.Level2Code.GDEnemyHealthBarObjects3.length !== 0 ? gdjs.Level2Code.GDEnemyHealthBarObjects3[0] : null), (gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length !== 0 ? gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[0] : null));
}
}
}

}


};gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5});
gdjs.Level2Code.eventsList28 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects, 200, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getTimerElapsedTimeInSecondsOrNaN("PathUpdate") >= 2 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5 */
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("Pathfinding").moveTo(runtimeScene, (( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5.length === 0 ) ? 0 :gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5[0].getPointX("")), (( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5.length === 0 ) ? 0 :gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5[0].getPointY("")));
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].resetTimer("PathUpdate");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects, 300, true);
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].activateBehavior("Pathfinding", true);
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects, 200, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].activateBehavior("Pathfinding", false);
}
}
}

}


};gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects3Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5});
gdjs.Level2Code.eventsList29 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects, 200, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects, 700, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getTimerElapsedTimeInSecondsOrNaN("PathUpdate") >= 2 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5 */
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("Pathfinding").moveTo(runtimeScene, (( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5.length === 0 ) ? 0 :gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5[0].getPointX("")), (( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5.length === 0 ) ? 0 :gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5[0].getPointY("")));
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].resetTimer("PathUpdate");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects, 300, true);
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].activateBehavior("Pathfinding", true);
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects, 200, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].activateBehavior("Pathfinding", false);
}
}
}

}


};gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5});
gdjs.Level2Code.eventsList30 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects, 200, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects, 700, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getTimerElapsedTimeInSecondsOrNaN("PathUpdate") >= 2 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5 */
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("Pathfinding").moveTo(runtimeScene, (( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5.length === 0 ) ? 0 :gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5[0].getPointX("")), (( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5.length === 0 ) ? 0 :gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5[0].getPointY("")));
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].resetTimer("PathUpdate");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects, 300, true);
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].activateBehavior("Pathfinding", true);
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects, 200, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].activateBehavior("Pathfinding", false);
}
}
}

}


};gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDDownMarkerObjects5Objects = Hashtable.newFrom({"DownMarker": gdjs.Level2Code.GDDownMarkerObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDUpMarkerObjects5Objects = Hashtable.newFrom({"UpMarker": gdjs.Level2Code.GDUpMarkerObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDLeftMarkerObjects5Objects = Hashtable.newFrom({"LeftMarker": gdjs.Level2Code.GDLeftMarkerObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDRightMarkerObjects5Objects = Hashtable.newFrom({"RightMarker": gdjs.Level2Code.GDRightMarkerObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDDownLeftMarkerObjects5Objects = Hashtable.newFrom({"DownLeftMarker": gdjs.Level2Code.GDDownLeftMarkerObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDDownRightMarkerObjects5Objects = Hashtable.newFrom({"DownRightMarker": gdjs.Level2Code.GDDownRightMarkerObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDUpLeftMarkerObjects5Objects = Hashtable.newFrom({"UpLeftMarker": gdjs.Level2Code.GDUpLeftMarkerObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDUpRightMarkerObjects5Objects = Hashtable.newFrom({"UpRightMarker": gdjs.Level2Code.GDUpRightMarkerObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4});
gdjs.Level2Code.eventsList31 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getVariableString(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)) == "Up" ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("TopDownMovement").simulateControl("Up");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getVariableString(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)) == "Down" ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("TopDownMovement").simulateControl("Down");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getVariableString(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)) == "Left" ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("TopDownMovement").simulateControl("Left");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getVariableString(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)) == "Right" ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("TopDownMovement").simulateControl("Right");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getVariableString(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)) == "DownLeft" ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("TopDownMovement").simulateControl("Down");
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("TopDownMovement").simulateControl("Left");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getVariableString(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)) == "DownRight" ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("TopDownMovement").simulateControl("Down");
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("TopDownMovement").simulateControl("Right");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getVariableString(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)) == "UpLeft" ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("TopDownMovement").simulateControl("Up");
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("TopDownMovement").simulateControl("Left");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getVariableString(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)) == "UpRight" ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("TopDownMovement").simulateControl("Up");
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getBehavior("TopDownMovement").simulateControl("Right");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("DownMarker"), gdjs.Level2Code.GDDownMarkerObjects5);
gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDDownMarkerObjects5Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)).setString("Down");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("UpMarker"), gdjs.Level2Code.GDUpMarkerObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDUpMarkerObjects5Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)).setString("Up");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("LeftMarker"), gdjs.Level2Code.GDLeftMarkerObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDLeftMarkerObjects5Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)).setString("Left");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("RightMarker"), gdjs.Level2Code.GDRightMarkerObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDRightMarkerObjects5Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)).setString("Right");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("DownLeftMarker"), gdjs.Level2Code.GDDownLeftMarkerObjects5);
gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDDownLeftMarkerObjects5Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)).setString("DownLeft");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("DownRightMarker"), gdjs.Level2Code.GDDownRightMarkerObjects5);
gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDDownRightMarkerObjects5Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)).setString("DownRight");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("UpLeftMarker"), gdjs.Level2Code.GDUpLeftMarkerObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDUpLeftMarkerObjects5Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)).setString("UpLeft");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("UpRightMarker"), gdjs.Level2Code.GDUpRightMarkerObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDUpRightMarkerObjects5Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].getVariables().getFromIndex(6)).setString("UpRight");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects5Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects5Objects, 250, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5[i].activateBehavior("TopDownMovement", false);
}
}
}

}


{

/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4 */
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects4Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects, 300, true);
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].activateBehavior("TopDownMovement", true);
}
}
}

}


};gdjs.Level2Code.eventsList32 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariableString(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(5)) == "Non-Pathfinding" ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].activateBehavior("Pathfinding", false);
}
}

{ //Subevents
gdjs.Level2Code.eventsList31(runtimeScene);} //End of subevents
}

}


};gdjs.Level2Code.eventsList33 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getVariableBoolean(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getVariables().getFromIndex(8), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3);

for (gdjs.Level2Code.forEachIndex4 = 0;gdjs.Level2Code.forEachIndex4 < gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length;++gdjs.Level2Code.forEachIndex4) {
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = 0;


gdjs.Level2Code.forEachTemporary4 = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[gdjs.Level2Code.forEachIndex4];
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.push(gdjs.Level2Code.forEachTemporary4);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariableString(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(5)) == "PathFinding" ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = k;
if (isConditionTrue_0) {
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].activateBehavior("TopDownMovement", false);
}
}

{ //Subevents: 
gdjs.Level2Code.eventsList28(runtimeScene);} //Subevents end.
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3);
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].separateFromObjectsList(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects3Objects, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3);

for (gdjs.Level2Code.forEachIndex4 = 0;gdjs.Level2Code.forEachIndex4 < gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length;++gdjs.Level2Code.forEachIndex4) {
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = 0;


gdjs.Level2Code.forEachTemporary4 = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[gdjs.Level2Code.forEachIndex4];
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.push(gdjs.Level2Code.forEachTemporary4);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariableString(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(5)) == "HardPathfindingEnemy" ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = k;
if (isConditionTrue_0) {
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].activateBehavior("TopDownMovement", false);
}
}

{ //Subevents: 
gdjs.Level2Code.eventsList29(runtimeScene);} //Subevents end.
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3);

for (gdjs.Level2Code.forEachIndex4 = 0;gdjs.Level2Code.forEachIndex4 < gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length;++gdjs.Level2Code.forEachIndex4) {
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = 0;


gdjs.Level2Code.forEachTemporary4 = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[gdjs.Level2Code.forEachIndex4];
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.push(gdjs.Level2Code.forEachTemporary4);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariableString(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(5)) == "BossPathfindingEnemy" ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = k;
if (isConditionTrue_0) {
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].activateBehavior("TopDownMovement", false);
}
}

{ //Subevents: 
gdjs.Level2Code.eventsList30(runtimeScene);} //Subevents end.
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2);

for (gdjs.Level2Code.forEachIndex3 = 0;gdjs.Level2Code.forEachIndex3 < gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2.length;++gdjs.Level2Code.forEachIndex3) {
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length = 0;


gdjs.Level2Code.forEachTemporary3 = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2[gdjs.Level2Code.forEachIndex3];
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.push(gdjs.Level2Code.forEachTemporary3);
let isConditionTrue_0 = false;
if (true) {

{ //Subevents: 
gdjs.Level2Code.eventsList32(runtimeScene);} //Subevents end.
}
}

}


};gdjs.Level2Code.eventsList34 = function(runtimeScene) {

};gdjs.Level2Code.mapOf = Hashtable.newFrom({});
gdjs.Level2Code.eventsList35 = function(runtimeScene) {

};gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDShellObjects4Objects = Hashtable.newFrom({"Shell": gdjs.Level2Code.GDShellObjects4});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDShellObjects4Objects = Hashtable.newFrom({"Shell": gdjs.Level2Code.GDShellObjects4});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDShellObjects4Objects = Hashtable.newFrom({"Shell": gdjs.Level2Code.GDShellObjects4});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Enemy_tank_body": gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDShellObjects4Objects = Hashtable.newFrom({"Shell": gdjs.Level2Code.GDShellObjects4});
gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects = Hashtable.newFrom({"Player_Tank_body": gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4});
gdjs.Level2Code.eventsList36 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3, gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4);

{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber((( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length === 0 ) ? 0 :gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[0].getAnimation()));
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

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4);
gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3, gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects4Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects, 850, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].getTimerElapsedTimeInSecondsOrNaN("ShellFireRate") >= 6 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].getVariableBoolean(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].getVariables().getFromIndex(2), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariableString(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(5)) == "PathFinding" ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4 */
gdjs.Level2Code.GDShellObjects4.length = 0;

{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].getBehavior("FireBullet").Fire((gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].getPointX("Enemy_shooting_point")), (gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].getPointY("Enemy_shooting_point")), gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDShellObjects4Objects, gdjs.evtTools.common.mod(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2)) * 45 + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3)) + 360, 360), 200, null);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].resetTimer("ShellFireRate");
}
}
{for(var i = 0, len = gdjs.Level2Code.GDShellObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDShellObjects4[i].returnVariable(gdjs.Level2Code.GDShellObjects4[i].getVariables().getFromIndex(0)).setNumber(2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4);
gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3, gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects4Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects, 850, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].getTimerElapsedTimeInSecondsOrNaN("ShellFireRate") >= 5 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].getVariableBoolean(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].getVariables().getFromIndex(2), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariableString(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(5)) == "Non-Pathfinding" ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4 */
gdjs.Level2Code.GDShellObjects4.length = 0;

{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].getBehavior("FireBullet").Fire((gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].getPointX("Enemy_shooting_point")), (gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].getPointY("Enemy_shooting_point")), gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDShellObjects4Objects, gdjs.evtTools.common.mod(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2)) * 45 + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3)) + 360, 360), 200, null);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].resetTimer("ShellFireRate");
}
}
{for(var i = 0, len = gdjs.Level2Code.GDShellObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDShellObjects4[i].returnVariable(gdjs.Level2Code.GDShellObjects4[i].getVariables().getFromIndex(0)).setNumber(2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4);
gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3, gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects4Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects, 850, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].getTimerElapsedTimeInSecondsOrNaN("ShellFireRate") >= 5 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].getVariableBoolean(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].getVariables().getFromIndex(2), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariableString(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(5)) == "HardPathfindingEnemy" ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4 */
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4 */
gdjs.Level2Code.GDShellObjects4.length = 0;

{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].getBehavior("FireBullet").FireTowardObject((gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].getPointX("Enemy_shooting_point")), (gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].getPointY("Enemy_shooting_point")), gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDShellObjects4Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects, 200, null);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].resetTimer("ShellFireRate");
}
}
{for(var i = 0, len = gdjs.Level2Code.GDShellObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDShellObjects4[i].returnVariable(gdjs.Level2Code.GDShellObjects4[i].getVariables().getFromIndex(0)).setNumber(2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4);
gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3, gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4);

gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDEnemy_95959595tank_95959595bodyObjects4Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects, 850, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].getTimerElapsedTimeInSecondsOrNaN("ShellFireRate") >= 4 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].getVariableBoolean(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].getVariables().getFromIndex(2), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariableString(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(5)) == "BossPathfindingEnemy" ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4 */
/* Reuse gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4 */
gdjs.Level2Code.GDShellObjects4.length = 0;

{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].getBehavior("FireBullet").FireTowardObject((gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].getPointX("Enemy_shooting_point")), (gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].getPointY("Enemy_shooting_point")), gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDShellObjects4Objects, gdjs.Level2Code.mapOfGDgdjs_9546Level2Code_9546GDPlayer_95959595Tank_95959595bodyObjects4Objects, 300, null);
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].resetTimer("ShellFireRate");
}
}
{for(var i = 0, len = gdjs.Level2Code.GDShellObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDShellObjects4[i].returnVariable(gdjs.Level2Code.GDShellObjects4[i].getVariables().getFromIndex(0)).setNumber(2);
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


};gdjs.Level2Code.eventsList37 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3);

for (gdjs.Level2Code.forEachIndex4 = 0;gdjs.Level2Code.forEachIndex4 < gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length;++gdjs.Level2Code.forEachIndex4) {
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length = 0;


gdjs.Level2Code.forEachTemporary4 = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[gdjs.Level2Code.forEachIndex4];
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.push(gdjs.Level2Code.forEachTemporary4);
let isConditionTrue_0 = false;
if (true) {
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].getVariables().getFromIndex(2)).setBoolean(false);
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

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3);

for (gdjs.Level2Code.forEachIndex4 = 0;gdjs.Level2Code.forEachIndex4 < gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length;++gdjs.Level2Code.forEachIndex4) {
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4);
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length = 0;


gdjs.Level2Code.forEachTemporary4 = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[gdjs.Level2Code.forEachIndex4];
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.push(gdjs.Level2Code.forEachTemporary4);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
isConditionTrue_1 = gdjs.evtTools.object.raycastObjectToPosition(gdjs.Level2Code.mapOf, (( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length === 0 ) ? 0 :gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[0].getPointX("Enemy_shooting_point")), (( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length === 0 ) ? 0 :gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[0].getPointY("Enemy_shooting_point")), (( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4.length === 0 ) ? 0 :gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4[0].getCenterXInScene()), (( gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4.length === 0 ) ? 0 :gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4[0].getCenterYInScene()), runtimeScene.getScene().getVariables().get("RayHitX"), runtimeScene.getScene().getVariables().get("RayHitY"), false);
isConditionTrue_0 = !isConditionTrue_1;
}
if (isConditionTrue_0) {
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4[i].getVariables().getFromIndex(2)).setBoolean(true);
}
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2);

for (gdjs.Level2Code.forEachIndex3 = 0;gdjs.Level2Code.forEachIndex3 < gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2.length;++gdjs.Level2Code.forEachIndex3) {
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = 0;


gdjs.Level2Code.forEachTemporary3 = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2[gdjs.Level2Code.forEachIndex3];
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.push(gdjs.Level2Code.forEachTemporary3);
let isConditionTrue_0 = false;
if (true) {

{ //Subevents: 
gdjs.Level2Code.eventsList36(runtimeScene);} //Subevents end.
}
}

}


};gdjs.Level2Code.eventsList38 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3);
gdjs.copyArray(runtimeScene.getObjects("Player_Tank_body"), gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3);
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.common.mod((gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getAngleToObject((gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length !== 0 ? gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3[0] : null))) + 360, 360));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) >= 337.5 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( !(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").getAnimationName() == "right") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").setAnimationName("right");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) < 22.5 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( !(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").getAnimationName() == "right") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").setAnimationName("right");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) >= 22.5 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) < 67.5 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( !(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").getAnimationName() == "right-down") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").setAnimationName("right-down");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) >= 67.5 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) < 112.5 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( !(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").getAnimationName() == "down") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").setAnimationName("down");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) >= 112.5 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) < 157.5 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( !(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").getAnimationName() == "left-down") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").setAnimationName("left-down");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) >= 157.5 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) < 202.5 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( !(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").getAnimationName() == "left") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").setAnimationName("left");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) >= 202.5 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) < 247.5 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( !(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").getAnimationName() == "left-up") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").setAnimationName("left-up");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) >= 247.5 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariableNumber(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getVariables().getFromIndex(0)) < 292.5 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length;i<l;++i) {
    if ( !(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").getAnimationName() == "up") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3[i].getBehavior("Animation").setAnimationName("up");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_turret"), gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2[i].getVariableNumber(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2[i].getVariables().getFromIndex(0)) >= 292.5 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2[i].getVariableNumber(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2[i].getVariables().getFromIndex(0)) < 337.5 ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2.length;i<l;++i) {
    if ( !(gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2[i].getBehavior("Animation").getAnimationName() == "right-up") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2[k] = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2[i].getBehavior("Animation").setAnimationName("right-up");
}
}
}

}


};gdjs.Level2Code.eventsList39 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4);

{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(0)).setNumber((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getPointX("")));
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(1)).setNumber((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getPointY("")));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4);

{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(3)).setNumber(gdjs.evtTools.common.distanceBetweenPositions((gdjs.RuntimeObject.getVariableNumber(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(0))), (gdjs.RuntimeObject.getVariableNumber(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(1))), (gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getPointX("")), (gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getPointY(""))));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4);

{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(2)).setNumber((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Pathfinding").getMovementAngle()));
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(3).getAsNumber() > 0.1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() >= 157.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() < 202.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( !(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").getAnimationName() == "left") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").setAnimationName("left");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(3).getAsNumber() > 0.1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() >= 247.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() < 292.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( !(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").getAnimationName() == "up") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").setAnimationName("up");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(3).getAsNumber() > 0.1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() >= 67.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() < 112.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( !(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").getAnimationName() == "down") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").setAnimationName("down");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(3).getAsNumber() > 0.1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() >= 202.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() < 247.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( !(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").getAnimationName() == "left-up") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").setAnimationName("left-up");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(3).getAsNumber() > 0.1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() >= 292.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() < 337.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( !(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").getAnimationName() == "right-up") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").setAnimationName("right-up");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(3).getAsNumber() > 0.1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() >= 112.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() < 157.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( !(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").getAnimationName() == "left-down") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").setAnimationName("left-down");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(3).getAsNumber() > 0.1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() >= 22.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() < 67.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( !(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").getAnimationName() == "right-down") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").setAnimationName("right-down");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(3).getAsNumber() > 0.1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() >= 337.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( !(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").getAnimationName() == "right") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").setAnimationName("right");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(3).getAsNumber() > 0.1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[0].getVariables()).getFromIndex(2).getAsNumber() < 22.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length;i<l;++i) {
    if ( !(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").getAnimationName() == "right") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getBehavior("Animation").setAnimationName("right");
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4);

{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(0)).setNumber((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getPointX("")));
}
}
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].returnVariable(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getVariables().getFromIndex(1)).setNumber((gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4[i].getPointY("")));
}
}
}

}


};gdjs.Level2Code.eventsList40 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2);

for (gdjs.Level2Code.forEachIndex3 = 0;gdjs.Level2Code.forEachIndex3 < gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2.length;++gdjs.Level2Code.forEachIndex3) {
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length = 0;


gdjs.Level2Code.forEachTemporary3 = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2[gdjs.Level2Code.forEachIndex3];
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.push(gdjs.Level2Code.forEachTemporary3);
let isConditionTrue_0 = false;
if (true) {

{ //Subevents: 
gdjs.Level2Code.eventsList39(runtimeScene);} //Subevents end.
}
}

}


};gdjs.Level2Code.eventsList41 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("TopDownMovement").isUsingControl("Up") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("Animation").setAnimationName("up");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("TopDownMovement").isUsingControl("Down") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("Animation").setAnimationName("down");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("TopDownMovement").isUsingControl("Right") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("Animation").setAnimationName("right");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("TopDownMovement").isUsingControl("Left") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("Animation").setAnimationName("left");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("TopDownMovement").isUsingControl("Left") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("TopDownMovement").isUsingControl("Up") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("Animation").setAnimationName("left-up");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("TopDownMovement").isUsingControl("Left") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("TopDownMovement").isUsingControl("Down") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("Animation").setAnimationName("left-down");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("TopDownMovement").isUsingControl("Right") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("TopDownMovement").isUsingControl("Up") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("Animation").setAnimationName("right-up");
}
}
}

}


{

gdjs.copyArray(gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2, gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("TopDownMovement").isUsingControl("Right") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length;i<l;++i) {
    if ( gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("TopDownMovement").isUsingControl("Down") ) {
        isConditionTrue_0 = true;
        gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[k] = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i];
        ++k;
    }
}
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3 */
{for(var i = 0, len = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length ;i < len;++i) {
    gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3[i].getBehavior("Animation").setAnimationName("right-down");
}
}
}

}


};gdjs.Level2Code.eventsList42 = function(runtimeScene) {

{


gdjs.Level2Code.eventsList27(runtimeScene);
}


{


gdjs.Level2Code.eventsList33(runtimeScene);
}


{


gdjs.Level2Code.eventsList37(runtimeScene);
}


{


gdjs.Level2Code.eventsList38(runtimeScene);
}


{


gdjs.Level2Code.eventsList40(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy_tank_body"), gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects1);

for (gdjs.Level2Code.forEachIndex2 = 0;gdjs.Level2Code.forEachIndex2 < gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects1.length;++gdjs.Level2Code.forEachIndex2) {
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2.length = 0;


gdjs.Level2Code.forEachTemporary2 = gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects1[gdjs.Level2Code.forEachIndex2];
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2.push(gdjs.Level2Code.forEachTemporary2);
let isConditionTrue_0 = false;
if (true) {

{ //Subevents: 
gdjs.Level2Code.eventsList41(runtimeScene);} //Subevents end.
}
}

}


};gdjs.Level2Code.eventsList43 = function(runtimeScene) {

{


gdjs.Level2Code.eventsList3(runtimeScene);
}


{


gdjs.Level2Code.eventsList6(runtimeScene);
}


{


gdjs.Level2Code.eventsList7(runtimeScene);
}


{


gdjs.Level2Code.eventsList8(runtimeScene);
}


{


gdjs.Level2Code.eventsList16(runtimeScene);
}


{


gdjs.Level2Code.eventsList22(runtimeScene);
}


{


gdjs.Level2Code.eventsList42(runtimeScene);
}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Level2Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Level2Code.GDShellObjects1.length = 0;
gdjs.Level2Code.GDShellObjects2.length = 0;
gdjs.Level2Code.GDShellObjects3.length = 0;
gdjs.Level2Code.GDShellObjects4.length = 0;
gdjs.Level2Code.GDShellObjects5.length = 0;
gdjs.Level2Code.GDShellObjects6.length = 0;
gdjs.Level2Code.GDMaintilemapObjects1.length = 0;
gdjs.Level2Code.GDMaintilemapObjects2.length = 0;
gdjs.Level2Code.GDMaintilemapObjects3.length = 0;
gdjs.Level2Code.GDMaintilemapObjects4.length = 0;
gdjs.Level2Code.GDMaintilemapObjects5.length = 0;
gdjs.Level2Code.GDMaintilemapObjects6.length = 0;
gdjs.Level2Code.GDTree1Objects1.length = 0;
gdjs.Level2Code.GDTree1Objects2.length = 0;
gdjs.Level2Code.GDTree1Objects3.length = 0;
gdjs.Level2Code.GDTree1Objects4.length = 0;
gdjs.Level2Code.GDTree1Objects5.length = 0;
gdjs.Level2Code.GDTree1Objects6.length = 0;
gdjs.Level2Code.GDTree1_9595colour2Objects1.length = 0;
gdjs.Level2Code.GDTree1_9595colour2Objects2.length = 0;
gdjs.Level2Code.GDTree1_9595colour2Objects3.length = 0;
gdjs.Level2Code.GDTree1_9595colour2Objects4.length = 0;
gdjs.Level2Code.GDTree1_9595colour2Objects5.length = 0;
gdjs.Level2Code.GDTree1_9595colour2Objects6.length = 0;
gdjs.Level2Code.GDTree2Objects1.length = 0;
gdjs.Level2Code.GDTree2Objects2.length = 0;
gdjs.Level2Code.GDTree2Objects3.length = 0;
gdjs.Level2Code.GDTree2Objects4.length = 0;
gdjs.Level2Code.GDTree2Objects5.length = 0;
gdjs.Level2Code.GDTree2Objects6.length = 0;
gdjs.Level2Code.GDTree2_9595small_9595colour2Objects1.length = 0;
gdjs.Level2Code.GDTree2_9595small_9595colour2Objects2.length = 0;
gdjs.Level2Code.GDTree2_9595small_9595colour2Objects3.length = 0;
gdjs.Level2Code.GDTree2_9595small_9595colour2Objects4.length = 0;
gdjs.Level2Code.GDTree2_9595small_9595colour2Objects5.length = 0;
gdjs.Level2Code.GDTree2_9595small_9595colour2Objects6.length = 0;
gdjs.Level2Code.GDRock1Objects1.length = 0;
gdjs.Level2Code.GDRock1Objects2.length = 0;
gdjs.Level2Code.GDRock1Objects3.length = 0;
gdjs.Level2Code.GDRock1Objects4.length = 0;
gdjs.Level2Code.GDRock1Objects5.length = 0;
gdjs.Level2Code.GDRock1Objects6.length = 0;
gdjs.Level2Code.GDRock2Objects1.length = 0;
gdjs.Level2Code.GDRock2Objects2.length = 0;
gdjs.Level2Code.GDRock2Objects3.length = 0;
gdjs.Level2Code.GDRock2Objects4.length = 0;
gdjs.Level2Code.GDRock2Objects5.length = 0;
gdjs.Level2Code.GDRock2Objects6.length = 0;
gdjs.Level2Code.GDRock3Objects1.length = 0;
gdjs.Level2Code.GDRock3Objects2.length = 0;
gdjs.Level2Code.GDRock3Objects3.length = 0;
gdjs.Level2Code.GDRock3Objects4.length = 0;
gdjs.Level2Code.GDRock3Objects5.length = 0;
gdjs.Level2Code.GDRock3Objects6.length = 0;
gdjs.Level2Code.GDRock_9595colour2Objects1.length = 0;
gdjs.Level2Code.GDRock_9595colour2Objects2.length = 0;
gdjs.Level2Code.GDRock_9595colour2Objects3.length = 0;
gdjs.Level2Code.GDRock_9595colour2Objects4.length = 0;
gdjs.Level2Code.GDRock_9595colour2Objects5.length = 0;
gdjs.Level2Code.GDRock_9595colour2Objects6.length = 0;
gdjs.Level2Code.GDTree2_9595colour2Objects1.length = 0;
gdjs.Level2Code.GDTree2_9595colour2Objects2.length = 0;
gdjs.Level2Code.GDTree2_9595colour2Objects3.length = 0;
gdjs.Level2Code.GDTree2_9595colour2Objects4.length = 0;
gdjs.Level2Code.GDTree2_9595colour2Objects5.length = 0;
gdjs.Level2Code.GDTree2_9595colour2Objects6.length = 0;
gdjs.Level2Code.GDTentObjects1.length = 0;
gdjs.Level2Code.GDTentObjects2.length = 0;
gdjs.Level2Code.GDTentObjects3.length = 0;
gdjs.Level2Code.GDTentObjects4.length = 0;
gdjs.Level2Code.GDTentObjects5.length = 0;
gdjs.Level2Code.GDTentObjects6.length = 0;
gdjs.Level2Code.GDBuilding1Objects1.length = 0;
gdjs.Level2Code.GDBuilding1Objects2.length = 0;
gdjs.Level2Code.GDBuilding1Objects3.length = 0;
gdjs.Level2Code.GDBuilding1Objects4.length = 0;
gdjs.Level2Code.GDBuilding1Objects5.length = 0;
gdjs.Level2Code.GDBuilding1Objects6.length = 0;
gdjs.Level2Code.GDBuilding2Objects1.length = 0;
gdjs.Level2Code.GDBuilding2Objects2.length = 0;
gdjs.Level2Code.GDBuilding2Objects3.length = 0;
gdjs.Level2Code.GDBuilding2Objects4.length = 0;
gdjs.Level2Code.GDBuilding2Objects5.length = 0;
gdjs.Level2Code.GDBuilding2Objects6.length = 0;
gdjs.Level2Code.GDTent2Objects1.length = 0;
gdjs.Level2Code.GDTent2Objects2.length = 0;
gdjs.Level2Code.GDTent2Objects3.length = 0;
gdjs.Level2Code.GDTent2Objects4.length = 0;
gdjs.Level2Code.GDTent2Objects5.length = 0;
gdjs.Level2Code.GDTent2Objects6.length = 0;
gdjs.Level2Code.GDTent3Objects1.length = 0;
gdjs.Level2Code.GDTent3Objects2.length = 0;
gdjs.Level2Code.GDTent3Objects3.length = 0;
gdjs.Level2Code.GDTent3Objects4.length = 0;
gdjs.Level2Code.GDTent3Objects5.length = 0;
gdjs.Level2Code.GDTent3Objects6.length = 0;
gdjs.Level2Code.GDFortifications1Objects1.length = 0;
gdjs.Level2Code.GDFortifications1Objects2.length = 0;
gdjs.Level2Code.GDFortifications1Objects3.length = 0;
gdjs.Level2Code.GDFortifications1Objects4.length = 0;
gdjs.Level2Code.GDFortifications1Objects5.length = 0;
gdjs.Level2Code.GDFortifications1Objects6.length = 0;
gdjs.Level2Code.GDForifications_95952Objects1.length = 0;
gdjs.Level2Code.GDForifications_95952Objects2.length = 0;
gdjs.Level2Code.GDForifications_95952Objects3.length = 0;
gdjs.Level2Code.GDForifications_95952Objects4.length = 0;
gdjs.Level2Code.GDForifications_95952Objects5.length = 0;
gdjs.Level2Code.GDForifications_95952Objects6.length = 0;
gdjs.Level2Code.GDForifications1_9595circleObjects1.length = 0;
gdjs.Level2Code.GDForifications1_9595circleObjects2.length = 0;
gdjs.Level2Code.GDForifications1_9595circleObjects3.length = 0;
gdjs.Level2Code.GDForifications1_9595circleObjects4.length = 0;
gdjs.Level2Code.GDForifications1_9595circleObjects5.length = 0;
gdjs.Level2Code.GDForifications1_9595circleObjects6.length = 0;
gdjs.Level2Code.GDWooding_9595buildingObjects1.length = 0;
gdjs.Level2Code.GDWooding_9595buildingObjects2.length = 0;
gdjs.Level2Code.GDWooding_9595buildingObjects3.length = 0;
gdjs.Level2Code.GDWooding_9595buildingObjects4.length = 0;
gdjs.Level2Code.GDWooding_9595buildingObjects5.length = 0;
gdjs.Level2Code.GDWooding_9595buildingObjects6.length = 0;
gdjs.Level2Code.GDWatchtowerObjects1.length = 0;
gdjs.Level2Code.GDWatchtowerObjects2.length = 0;
gdjs.Level2Code.GDWatchtowerObjects3.length = 0;
gdjs.Level2Code.GDWatchtowerObjects4.length = 0;
gdjs.Level2Code.GDWatchtowerObjects5.length = 0;
gdjs.Level2Code.GDWatchtowerObjects6.length = 0;
gdjs.Level2Code.GDBox1Objects1.length = 0;
gdjs.Level2Code.GDBox1Objects2.length = 0;
gdjs.Level2Code.GDBox1Objects3.length = 0;
gdjs.Level2Code.GDBox1Objects4.length = 0;
gdjs.Level2Code.GDBox1Objects5.length = 0;
gdjs.Level2Code.GDBox1Objects6.length = 0;
gdjs.Level2Code.GDGeneratorObjects1.length = 0;
gdjs.Level2Code.GDGeneratorObjects2.length = 0;
gdjs.Level2Code.GDGeneratorObjects3.length = 0;
gdjs.Level2Code.GDGeneratorObjects4.length = 0;
gdjs.Level2Code.GDGeneratorObjects5.length = 0;
gdjs.Level2Code.GDGeneratorObjects6.length = 0;
gdjs.Level2Code.GDBuilding_9595HilicoperpadObjects1.length = 0;
gdjs.Level2Code.GDBuilding_9595HilicoperpadObjects2.length = 0;
gdjs.Level2Code.GDBuilding_9595HilicoperpadObjects3.length = 0;
gdjs.Level2Code.GDBuilding_9595HilicoperpadObjects4.length = 0;
gdjs.Level2Code.GDBuilding_9595HilicoperpadObjects5.length = 0;
gdjs.Level2Code.GDBuilding_9595HilicoperpadObjects6.length = 0;
gdjs.Level2Code.GDDestroyed_9595buldingsObjects1.length = 0;
gdjs.Level2Code.GDDestroyed_9595buldingsObjects2.length = 0;
gdjs.Level2Code.GDDestroyed_9595buldingsObjects3.length = 0;
gdjs.Level2Code.GDDestroyed_9595buldingsObjects4.length = 0;
gdjs.Level2Code.GDDestroyed_9595buldingsObjects5.length = 0;
gdjs.Level2Code.GDDestroyed_9595buldingsObjects6.length = 0;
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects1.length = 0;
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2.length = 0;
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length = 0;
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = 0;
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length = 0;
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects6.length = 0;
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects1.length = 0;
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2.length = 0;
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = 0;
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length = 0;
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects5.length = 0;
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects6.length = 0;
gdjs.Level2Code.GDEnemy_9595spawnerObjects1.length = 0;
gdjs.Level2Code.GDEnemy_9595spawnerObjects2.length = 0;
gdjs.Level2Code.GDEnemy_9595spawnerObjects3.length = 0;
gdjs.Level2Code.GDEnemy_9595spawnerObjects4.length = 0;
gdjs.Level2Code.GDEnemy_9595spawnerObjects5.length = 0;
gdjs.Level2Code.GDEnemy_9595spawnerObjects6.length = 0;
gdjs.Level2Code.GDWayPointObjects1.length = 0;
gdjs.Level2Code.GDWayPointObjects2.length = 0;
gdjs.Level2Code.GDWayPointObjects3.length = 0;
gdjs.Level2Code.GDWayPointObjects4.length = 0;
gdjs.Level2Code.GDWayPointObjects5.length = 0;
gdjs.Level2Code.GDWayPointObjects6.length = 0;
gdjs.Level2Code.GDUpMarkerObjects1.length = 0;
gdjs.Level2Code.GDUpMarkerObjects2.length = 0;
gdjs.Level2Code.GDUpMarkerObjects3.length = 0;
gdjs.Level2Code.GDUpMarkerObjects4.length = 0;
gdjs.Level2Code.GDUpMarkerObjects5.length = 0;
gdjs.Level2Code.GDUpMarkerObjects6.length = 0;
gdjs.Level2Code.GDDownMarkerObjects1.length = 0;
gdjs.Level2Code.GDDownMarkerObjects2.length = 0;
gdjs.Level2Code.GDDownMarkerObjects3.length = 0;
gdjs.Level2Code.GDDownMarkerObjects4.length = 0;
gdjs.Level2Code.GDDownMarkerObjects5.length = 0;
gdjs.Level2Code.GDDownMarkerObjects6.length = 0;
gdjs.Level2Code.GDEnemySpawnCheckPointObjects1.length = 0;
gdjs.Level2Code.GDEnemySpawnCheckPointObjects2.length = 0;
gdjs.Level2Code.GDEnemySpawnCheckPointObjects3.length = 0;
gdjs.Level2Code.GDEnemySpawnCheckPointObjects4.length = 0;
gdjs.Level2Code.GDEnemySpawnCheckPointObjects5.length = 0;
gdjs.Level2Code.GDEnemySpawnCheckPointObjects6.length = 0;
gdjs.Level2Code.GDExplosionObjects1.length = 0;
gdjs.Level2Code.GDExplosionObjects2.length = 0;
gdjs.Level2Code.GDExplosionObjects3.length = 0;
gdjs.Level2Code.GDExplosionObjects4.length = 0;
gdjs.Level2Code.GDExplosionObjects5.length = 0;
gdjs.Level2Code.GDExplosionObjects6.length = 0;
gdjs.Level2Code.GDExplosion2Objects1.length = 0;
gdjs.Level2Code.GDExplosion2Objects2.length = 0;
gdjs.Level2Code.GDExplosion2Objects3.length = 0;
gdjs.Level2Code.GDExplosion2Objects4.length = 0;
gdjs.Level2Code.GDExplosion2Objects5.length = 0;
gdjs.Level2Code.GDExplosion2Objects6.length = 0;
gdjs.Level2Code.GDExplosion3Objects1.length = 0;
gdjs.Level2Code.GDExplosion3Objects2.length = 0;
gdjs.Level2Code.GDExplosion3Objects3.length = 0;
gdjs.Level2Code.GDExplosion3Objects4.length = 0;
gdjs.Level2Code.GDExplosion3Objects5.length = 0;
gdjs.Level2Code.GDExplosion3Objects6.length = 0;
gdjs.Level2Code.GDExplosion4Objects1.length = 0;
gdjs.Level2Code.GDExplosion4Objects2.length = 0;
gdjs.Level2Code.GDExplosion4Objects3.length = 0;
gdjs.Level2Code.GDExplosion4Objects4.length = 0;
gdjs.Level2Code.GDExplosion4Objects5.length = 0;
gdjs.Level2Code.GDExplosion4Objects6.length = 0;
gdjs.Level2Code.GDWaterExplosionObjects1.length = 0;
gdjs.Level2Code.GDWaterExplosionObjects2.length = 0;
gdjs.Level2Code.GDWaterExplosionObjects3.length = 0;
gdjs.Level2Code.GDWaterExplosionObjects4.length = 0;
gdjs.Level2Code.GDWaterExplosionObjects5.length = 0;
gdjs.Level2Code.GDWaterExplosionObjects6.length = 0;
gdjs.Level2Code.GDExplosion5Objects1.length = 0;
gdjs.Level2Code.GDExplosion5Objects2.length = 0;
gdjs.Level2Code.GDExplosion5Objects3.length = 0;
gdjs.Level2Code.GDExplosion5Objects4.length = 0;
gdjs.Level2Code.GDExplosion5Objects5.length = 0;
gdjs.Level2Code.GDExplosion5Objects6.length = 0;
gdjs.Level2Code.GDPlayerHealthBarObjects1.length = 0;
gdjs.Level2Code.GDPlayerHealthBarObjects2.length = 0;
gdjs.Level2Code.GDPlayerHealthBarObjects3.length = 0;
gdjs.Level2Code.GDPlayerHealthBarObjects4.length = 0;
gdjs.Level2Code.GDPlayerHealthBarObjects5.length = 0;
gdjs.Level2Code.GDPlayerHealthBarObjects6.length = 0;
gdjs.Level2Code.GDEnemyHealthBarObjects1.length = 0;
gdjs.Level2Code.GDEnemyHealthBarObjects2.length = 0;
gdjs.Level2Code.GDEnemyHealthBarObjects3.length = 0;
gdjs.Level2Code.GDEnemyHealthBarObjects4.length = 0;
gdjs.Level2Code.GDEnemyHealthBarObjects5.length = 0;
gdjs.Level2Code.GDEnemyHealthBarObjects6.length = 0;
gdjs.Level2Code.GDBulletObjects1.length = 0;
gdjs.Level2Code.GDBulletObjects2.length = 0;
gdjs.Level2Code.GDBulletObjects3.length = 0;
gdjs.Level2Code.GDBulletObjects4.length = 0;
gdjs.Level2Code.GDBulletObjects5.length = 0;
gdjs.Level2Code.GDBulletObjects6.length = 0;
gdjs.Level2Code.GDBuilding5Objects1.length = 0;
gdjs.Level2Code.GDBuilding5Objects2.length = 0;
gdjs.Level2Code.GDBuilding5Objects3.length = 0;
gdjs.Level2Code.GDBuilding5Objects4.length = 0;
gdjs.Level2Code.GDBuilding5Objects5.length = 0;
gdjs.Level2Code.GDBuilding5Objects6.length = 0;
gdjs.Level2Code.GDMedCenterObjects1.length = 0;
gdjs.Level2Code.GDMedCenterObjects2.length = 0;
gdjs.Level2Code.GDMedCenterObjects3.length = 0;
gdjs.Level2Code.GDMedCenterObjects4.length = 0;
gdjs.Level2Code.GDMedCenterObjects5.length = 0;
gdjs.Level2Code.GDMedCenterObjects6.length = 0;
gdjs.Level2Code.GDLargeTentObjects1.length = 0;
gdjs.Level2Code.GDLargeTentObjects2.length = 0;
gdjs.Level2Code.GDLargeTentObjects3.length = 0;
gdjs.Level2Code.GDLargeTentObjects4.length = 0;
gdjs.Level2Code.GDLargeTentObjects5.length = 0;
gdjs.Level2Code.GDLargeTentObjects6.length = 0;
gdjs.Level2Code.GDCommandCenterObjects1.length = 0;
gdjs.Level2Code.GDCommandCenterObjects2.length = 0;
gdjs.Level2Code.GDCommandCenterObjects3.length = 0;
gdjs.Level2Code.GDCommandCenterObjects4.length = 0;
gdjs.Level2Code.GDCommandCenterObjects5.length = 0;
gdjs.Level2Code.GDCommandCenterObjects6.length = 0;
gdjs.Level2Code.GDAreYouSureObjects1.length = 0;
gdjs.Level2Code.GDAreYouSureObjects2.length = 0;
gdjs.Level2Code.GDAreYouSureObjects3.length = 0;
gdjs.Level2Code.GDAreYouSureObjects4.length = 0;
gdjs.Level2Code.GDAreYouSureObjects5.length = 0;
gdjs.Level2Code.GDAreYouSureObjects6.length = 0;
gdjs.Level2Code.GDPanelAreYouSureObjects1.length = 0;
gdjs.Level2Code.GDPanelAreYouSureObjects2.length = 0;
gdjs.Level2Code.GDPanelAreYouSureObjects3.length = 0;
gdjs.Level2Code.GDPanelAreYouSureObjects4.length = 0;
gdjs.Level2Code.GDPanelAreYouSureObjects5.length = 0;
gdjs.Level2Code.GDPanelAreYouSureObjects6.length = 0;
gdjs.Level2Code.GDPanelYesObjects1.length = 0;
gdjs.Level2Code.GDPanelYesObjects2.length = 0;
gdjs.Level2Code.GDPanelYesObjects3.length = 0;
gdjs.Level2Code.GDPanelYesObjects4.length = 0;
gdjs.Level2Code.GDPanelYesObjects5.length = 0;
gdjs.Level2Code.GDPanelYesObjects6.length = 0;
gdjs.Level2Code.GDAnswerYesObjects1.length = 0;
gdjs.Level2Code.GDAnswerYesObjects2.length = 0;
gdjs.Level2Code.GDAnswerYesObjects3.length = 0;
gdjs.Level2Code.GDAnswerYesObjects4.length = 0;
gdjs.Level2Code.GDAnswerYesObjects5.length = 0;
gdjs.Level2Code.GDAnswerYesObjects6.length = 0;
gdjs.Level2Code.GDSpawnStarterObjects1.length = 0;
gdjs.Level2Code.GDSpawnStarterObjects2.length = 0;
gdjs.Level2Code.GDSpawnStarterObjects3.length = 0;
gdjs.Level2Code.GDSpawnStarterObjects4.length = 0;
gdjs.Level2Code.GDSpawnStarterObjects5.length = 0;
gdjs.Level2Code.GDSpawnStarterObjects6.length = 0;
gdjs.Level2Code.GDStarObjects1.length = 0;
gdjs.Level2Code.GDStarObjects2.length = 0;
gdjs.Level2Code.GDStarObjects3.length = 0;
gdjs.Level2Code.GDStarObjects4.length = 0;
gdjs.Level2Code.GDStarObjects5.length = 0;
gdjs.Level2Code.GDStarObjects6.length = 0;
gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects1.length = 0;
gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects2.length = 0;
gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects3.length = 0;
gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects4.length = 0;
gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects5.length = 0;
gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects6.length = 0;
gdjs.Level2Code.GDDownLeftMarkerObjects1.length = 0;
gdjs.Level2Code.GDDownLeftMarkerObjects2.length = 0;
gdjs.Level2Code.GDDownLeftMarkerObjects3.length = 0;
gdjs.Level2Code.GDDownLeftMarkerObjects4.length = 0;
gdjs.Level2Code.GDDownLeftMarkerObjects5.length = 0;
gdjs.Level2Code.GDDownLeftMarkerObjects6.length = 0;
gdjs.Level2Code.GDDownRightMarkerObjects1.length = 0;
gdjs.Level2Code.GDDownRightMarkerObjects2.length = 0;
gdjs.Level2Code.GDDownRightMarkerObjects3.length = 0;
gdjs.Level2Code.GDDownRightMarkerObjects4.length = 0;
gdjs.Level2Code.GDDownRightMarkerObjects5.length = 0;
gdjs.Level2Code.GDDownRightMarkerObjects6.length = 0;
gdjs.Level2Code.GDRightMarkerObjects1.length = 0;
gdjs.Level2Code.GDRightMarkerObjects2.length = 0;
gdjs.Level2Code.GDRightMarkerObjects3.length = 0;
gdjs.Level2Code.GDRightMarkerObjects4.length = 0;
gdjs.Level2Code.GDRightMarkerObjects5.length = 0;
gdjs.Level2Code.GDRightMarkerObjects6.length = 0;
gdjs.Level2Code.GDLeftMarkerObjects1.length = 0;
gdjs.Level2Code.GDLeftMarkerObjects2.length = 0;
gdjs.Level2Code.GDLeftMarkerObjects3.length = 0;
gdjs.Level2Code.GDLeftMarkerObjects4.length = 0;
gdjs.Level2Code.GDLeftMarkerObjects5.length = 0;
gdjs.Level2Code.GDLeftMarkerObjects6.length = 0;
gdjs.Level2Code.GDUpLeftMarkerObjects1.length = 0;
gdjs.Level2Code.GDUpLeftMarkerObjects2.length = 0;
gdjs.Level2Code.GDUpLeftMarkerObjects3.length = 0;
gdjs.Level2Code.GDUpLeftMarkerObjects4.length = 0;
gdjs.Level2Code.GDUpLeftMarkerObjects5.length = 0;
gdjs.Level2Code.GDUpLeftMarkerObjects6.length = 0;
gdjs.Level2Code.GDUpRightMarkerObjects1.length = 0;
gdjs.Level2Code.GDUpRightMarkerObjects2.length = 0;
gdjs.Level2Code.GDUpRightMarkerObjects3.length = 0;
gdjs.Level2Code.GDUpRightMarkerObjects4.length = 0;
gdjs.Level2Code.GDUpRightMarkerObjects5.length = 0;
gdjs.Level2Code.GDUpRightMarkerObjects6.length = 0;
gdjs.Level2Code.GDPlayerStatsObjects1.length = 0;
gdjs.Level2Code.GDPlayerStatsObjects2.length = 0;
gdjs.Level2Code.GDPlayerStatsObjects3.length = 0;
gdjs.Level2Code.GDPlayerStatsObjects4.length = 0;
gdjs.Level2Code.GDPlayerStatsObjects5.length = 0;
gdjs.Level2Code.GDPlayerStatsObjects6.length = 0;
gdjs.Level2Code.GDBossTankSpawnerObjects1.length = 0;
gdjs.Level2Code.GDBossTankSpawnerObjects2.length = 0;
gdjs.Level2Code.GDBossTankSpawnerObjects3.length = 0;
gdjs.Level2Code.GDBossTankSpawnerObjects4.length = 0;
gdjs.Level2Code.GDBossTankSpawnerObjects5.length = 0;
gdjs.Level2Code.GDBossTankSpawnerObjects6.length = 0;
gdjs.Level2Code.GDTransitionObjects1.length = 0;
gdjs.Level2Code.GDTransitionObjects2.length = 0;
gdjs.Level2Code.GDTransitionObjects3.length = 0;
gdjs.Level2Code.GDTransitionObjects4.length = 0;
gdjs.Level2Code.GDTransitionObjects5.length = 0;
gdjs.Level2Code.GDTransitionObjects6.length = 0;
gdjs.Level2Code.GDStarSpawnPointObjects1.length = 0;
gdjs.Level2Code.GDStarSpawnPointObjects2.length = 0;
gdjs.Level2Code.GDStarSpawnPointObjects3.length = 0;
gdjs.Level2Code.GDStarSpawnPointObjects4.length = 0;
gdjs.Level2Code.GDStarSpawnPointObjects5.length = 0;
gdjs.Level2Code.GDStarSpawnPointObjects6.length = 0;
gdjs.Level2Code.GDCollectAllStarsObjects1.length = 0;
gdjs.Level2Code.GDCollectAllStarsObjects2.length = 0;
gdjs.Level2Code.GDCollectAllStarsObjects3.length = 0;
gdjs.Level2Code.GDCollectAllStarsObjects4.length = 0;
gdjs.Level2Code.GDCollectAllStarsObjects5.length = 0;
gdjs.Level2Code.GDCollectAllStarsObjects6.length = 0;
gdjs.Level2Code.GDHardSpawnStarterObjects1.length = 0;
gdjs.Level2Code.GDHardSpawnStarterObjects2.length = 0;
gdjs.Level2Code.GDHardSpawnStarterObjects3.length = 0;
gdjs.Level2Code.GDHardSpawnStarterObjects4.length = 0;
gdjs.Level2Code.GDHardSpawnStarterObjects5.length = 0;
gdjs.Level2Code.GDHardSpawnStarterObjects6.length = 0;
gdjs.Level2Code.GDHealthPickUpObjects1.length = 0;
gdjs.Level2Code.GDHealthPickUpObjects2.length = 0;
gdjs.Level2Code.GDHealthPickUpObjects3.length = 0;
gdjs.Level2Code.GDHealthPickUpObjects4.length = 0;
gdjs.Level2Code.GDHealthPickUpObjects5.length = 0;
gdjs.Level2Code.GDHealthPickUpObjects6.length = 0;
gdjs.Level2Code.GDHealthUpgradeObjects1.length = 0;
gdjs.Level2Code.GDHealthUpgradeObjects2.length = 0;
gdjs.Level2Code.GDHealthUpgradeObjects3.length = 0;
gdjs.Level2Code.GDHealthUpgradeObjects4.length = 0;
gdjs.Level2Code.GDHealthUpgradeObjects5.length = 0;
gdjs.Level2Code.GDHealthUpgradeObjects6.length = 0;
gdjs.Level2Code.GDBossSpawnStarterObjects1.length = 0;
gdjs.Level2Code.GDBossSpawnStarterObjects2.length = 0;
gdjs.Level2Code.GDBossSpawnStarterObjects3.length = 0;
gdjs.Level2Code.GDBossSpawnStarterObjects4.length = 0;
gdjs.Level2Code.GDBossSpawnStarterObjects5.length = 0;
gdjs.Level2Code.GDBossSpawnStarterObjects6.length = 0;
gdjs.Level2Code.GDHealthPickUp2Objects1.length = 0;
gdjs.Level2Code.GDHealthPickUp2Objects2.length = 0;
gdjs.Level2Code.GDHealthPickUp2Objects3.length = 0;
gdjs.Level2Code.GDHealthPickUp2Objects4.length = 0;
gdjs.Level2Code.GDHealthPickUp2Objects5.length = 0;
gdjs.Level2Code.GDHealthPickUp2Objects6.length = 0;
gdjs.Level2Code.GDExtraEnemySpawnerObjects1.length = 0;
gdjs.Level2Code.GDExtraEnemySpawnerObjects2.length = 0;
gdjs.Level2Code.GDExtraEnemySpawnerObjects3.length = 0;
gdjs.Level2Code.GDExtraEnemySpawnerObjects4.length = 0;
gdjs.Level2Code.GDExtraEnemySpawnerObjects5.length = 0;
gdjs.Level2Code.GDExtraEnemySpawnerObjects6.length = 0;
gdjs.Level2Code.GDRightDirectionArrowChangerObjects1.length = 0;
gdjs.Level2Code.GDRightDirectionArrowChangerObjects2.length = 0;
gdjs.Level2Code.GDRightDirectionArrowChangerObjects3.length = 0;
gdjs.Level2Code.GDRightDirectionArrowChangerObjects4.length = 0;
gdjs.Level2Code.GDRightDirectionArrowChangerObjects5.length = 0;
gdjs.Level2Code.GDRightDirectionArrowChangerObjects6.length = 0;
gdjs.Level2Code.GDLeftDirectionArrowChangerObjects1.length = 0;
gdjs.Level2Code.GDLeftDirectionArrowChangerObjects2.length = 0;
gdjs.Level2Code.GDLeftDirectionArrowChangerObjects3.length = 0;
gdjs.Level2Code.GDLeftDirectionArrowChangerObjects4.length = 0;
gdjs.Level2Code.GDLeftDirectionArrowChangerObjects5.length = 0;
gdjs.Level2Code.GDLeftDirectionArrowChangerObjects6.length = 0;
gdjs.Level2Code.GDDownDirectionArrowChangerObjects1.length = 0;
gdjs.Level2Code.GDDownDirectionArrowChangerObjects2.length = 0;
gdjs.Level2Code.GDDownDirectionArrowChangerObjects3.length = 0;
gdjs.Level2Code.GDDownDirectionArrowChangerObjects4.length = 0;
gdjs.Level2Code.GDDownDirectionArrowChangerObjects5.length = 0;
gdjs.Level2Code.GDDownDirectionArrowChangerObjects6.length = 0;
gdjs.Level2Code.GDUpDirectionArrowChangerObjects1.length = 0;
gdjs.Level2Code.GDUpDirectionArrowChangerObjects2.length = 0;
gdjs.Level2Code.GDUpDirectionArrowChangerObjects3.length = 0;
gdjs.Level2Code.GDUpDirectionArrowChangerObjects4.length = 0;
gdjs.Level2Code.GDUpDirectionArrowChangerObjects5.length = 0;
gdjs.Level2Code.GDUpDirectionArrowChangerObjects6.length = 0;
gdjs.Level2Code.GDHelpArrowObjects1.length = 0;
gdjs.Level2Code.GDHelpArrowObjects2.length = 0;
gdjs.Level2Code.GDHelpArrowObjects3.length = 0;
gdjs.Level2Code.GDHelpArrowObjects4.length = 0;
gdjs.Level2Code.GDHelpArrowObjects5.length = 0;
gdjs.Level2Code.GDHelpArrowObjects6.length = 0;
gdjs.Level2Code.GDPanelResartObjects1.length = 0;
gdjs.Level2Code.GDPanelResartObjects2.length = 0;
gdjs.Level2Code.GDPanelResartObjects3.length = 0;
gdjs.Level2Code.GDPanelResartObjects4.length = 0;
gdjs.Level2Code.GDPanelResartObjects5.length = 0;
gdjs.Level2Code.GDPanelResartObjects6.length = 0;
gdjs.Level2Code.GDPanelObjects1.length = 0;
gdjs.Level2Code.GDPanelObjects2.length = 0;
gdjs.Level2Code.GDPanelObjects3.length = 0;
gdjs.Level2Code.GDPanelObjects4.length = 0;
gdjs.Level2Code.GDPanelObjects5.length = 0;
gdjs.Level2Code.GDPanelObjects6.length = 0;
gdjs.Level2Code.GDBackObjects1.length = 0;
gdjs.Level2Code.GDBackObjects2.length = 0;
gdjs.Level2Code.GDBackObjects3.length = 0;
gdjs.Level2Code.GDBackObjects4.length = 0;
gdjs.Level2Code.GDBackObjects5.length = 0;
gdjs.Level2Code.GDBackObjects6.length = 0;
gdjs.Level2Code.GDPlayObjects1.length = 0;
gdjs.Level2Code.GDPlayObjects2.length = 0;
gdjs.Level2Code.GDPlayObjects3.length = 0;
gdjs.Level2Code.GDPlayObjects4.length = 0;
gdjs.Level2Code.GDPlayObjects5.length = 0;
gdjs.Level2Code.GDPlayObjects6.length = 0;
gdjs.Level2Code.GDSoundONObjects1.length = 0;
gdjs.Level2Code.GDSoundONObjects2.length = 0;
gdjs.Level2Code.GDSoundONObjects3.length = 0;
gdjs.Level2Code.GDSoundONObjects4.length = 0;
gdjs.Level2Code.GDSoundONObjects5.length = 0;
gdjs.Level2Code.GDSoundONObjects6.length = 0;
gdjs.Level2Code.GDSoundOffObjects1.length = 0;
gdjs.Level2Code.GDSoundOffObjects2.length = 0;
gdjs.Level2Code.GDSoundOffObjects3.length = 0;
gdjs.Level2Code.GDSoundOffObjects4.length = 0;
gdjs.Level2Code.GDSoundOffObjects5.length = 0;
gdjs.Level2Code.GDSoundOffObjects6.length = 0;
gdjs.Level2Code.GDHomeObjects1.length = 0;
gdjs.Level2Code.GDHomeObjects2.length = 0;
gdjs.Level2Code.GDHomeObjects3.length = 0;
gdjs.Level2Code.GDHomeObjects4.length = 0;
gdjs.Level2Code.GDHomeObjects5.length = 0;
gdjs.Level2Code.GDHomeObjects6.length = 0;
gdjs.Level2Code.GDQuitObjects1.length = 0;
gdjs.Level2Code.GDQuitObjects2.length = 0;
gdjs.Level2Code.GDQuitObjects3.length = 0;
gdjs.Level2Code.GDQuitObjects4.length = 0;
gdjs.Level2Code.GDQuitObjects5.length = 0;
gdjs.Level2Code.GDQuitObjects6.length = 0;
gdjs.Level2Code.GDPanelHomeObjects1.length = 0;
gdjs.Level2Code.GDPanelHomeObjects2.length = 0;
gdjs.Level2Code.GDPanelHomeObjects3.length = 0;
gdjs.Level2Code.GDPanelHomeObjects4.length = 0;
gdjs.Level2Code.GDPanelHomeObjects5.length = 0;
gdjs.Level2Code.GDPanelHomeObjects6.length = 0;
gdjs.Level2Code.GDPanelPlayObjects1.length = 0;
gdjs.Level2Code.GDPanelPlayObjects2.length = 0;
gdjs.Level2Code.GDPanelPlayObjects3.length = 0;
gdjs.Level2Code.GDPanelPlayObjects4.length = 0;
gdjs.Level2Code.GDPanelPlayObjects5.length = 0;
gdjs.Level2Code.GDPanelPlayObjects6.length = 0;
gdjs.Level2Code.GDUICornerObjects1.length = 0;
gdjs.Level2Code.GDUICornerObjects2.length = 0;
gdjs.Level2Code.GDUICornerObjects3.length = 0;
gdjs.Level2Code.GDUICornerObjects4.length = 0;
gdjs.Level2Code.GDUICornerObjects5.length = 0;
gdjs.Level2Code.GDUICornerObjects6.length = 0;
gdjs.Level2Code.GDSettingsObjects1.length = 0;
gdjs.Level2Code.GDSettingsObjects2.length = 0;
gdjs.Level2Code.GDSettingsObjects3.length = 0;
gdjs.Level2Code.GDSettingsObjects4.length = 0;
gdjs.Level2Code.GDSettingsObjects5.length = 0;
gdjs.Level2Code.GDSettingsObjects6.length = 0;
gdjs.Level2Code.GDHeaderObjects1.length = 0;
gdjs.Level2Code.GDHeaderObjects2.length = 0;
gdjs.Level2Code.GDHeaderObjects3.length = 0;
gdjs.Level2Code.GDHeaderObjects4.length = 0;
gdjs.Level2Code.GDHeaderObjects5.length = 0;
gdjs.Level2Code.GDHeaderObjects6.length = 0;
gdjs.Level2Code.GDPanelLevelsObjects1.length = 0;
gdjs.Level2Code.GDPanelLevelsObjects2.length = 0;
gdjs.Level2Code.GDPanelLevelsObjects3.length = 0;
gdjs.Level2Code.GDPanelLevelsObjects4.length = 0;
gdjs.Level2Code.GDPanelLevelsObjects5.length = 0;
gdjs.Level2Code.GDPanelLevelsObjects6.length = 0;
gdjs.Level2Code.GDLevelsObjects1.length = 0;
gdjs.Level2Code.GDLevelsObjects2.length = 0;
gdjs.Level2Code.GDLevelsObjects3.length = 0;
gdjs.Level2Code.GDLevelsObjects4.length = 0;
gdjs.Level2Code.GDLevelsObjects5.length = 0;
gdjs.Level2Code.GDLevelsObjects6.length = 0;
gdjs.Level2Code.GDLevelCompletedObjects1.length = 0;
gdjs.Level2Code.GDLevelCompletedObjects2.length = 0;
gdjs.Level2Code.GDLevelCompletedObjects3.length = 0;
gdjs.Level2Code.GDLevelCompletedObjects4.length = 0;
gdjs.Level2Code.GDLevelCompletedObjects5.length = 0;
gdjs.Level2Code.GDLevelCompletedObjects6.length = 0;
gdjs.Level2Code.GDGameOverObjects1.length = 0;
gdjs.Level2Code.GDGameOverObjects2.length = 0;
gdjs.Level2Code.GDGameOverObjects3.length = 0;
gdjs.Level2Code.GDGameOverObjects4.length = 0;
gdjs.Level2Code.GDGameOverObjects5.length = 0;
gdjs.Level2Code.GDGameOverObjects6.length = 0;
gdjs.Level2Code.GDRestartObjects1.length = 0;
gdjs.Level2Code.GDRestartObjects2.length = 0;
gdjs.Level2Code.GDRestartObjects3.length = 0;
gdjs.Level2Code.GDRestartObjects4.length = 0;
gdjs.Level2Code.GDRestartObjects5.length = 0;
gdjs.Level2Code.GDRestartObjects6.length = 0;
gdjs.Level2Code.GDShootingTypePanelObjects1.length = 0;
gdjs.Level2Code.GDShootingTypePanelObjects2.length = 0;
gdjs.Level2Code.GDShootingTypePanelObjects3.length = 0;
gdjs.Level2Code.GDShootingTypePanelObjects4.length = 0;
gdjs.Level2Code.GDShootingTypePanelObjects5.length = 0;
gdjs.Level2Code.GDShootingTypePanelObjects6.length = 0;
gdjs.Level2Code.GDPanelCursorAimingObjects1.length = 0;
gdjs.Level2Code.GDPanelCursorAimingObjects2.length = 0;
gdjs.Level2Code.GDPanelCursorAimingObjects3.length = 0;
gdjs.Level2Code.GDPanelCursorAimingObjects4.length = 0;
gdjs.Level2Code.GDPanelCursorAimingObjects5.length = 0;
gdjs.Level2Code.GDPanelCursorAimingObjects6.length = 0;
gdjs.Level2Code.GDPanelEightDirectionAimingObjects1.length = 0;
gdjs.Level2Code.GDPanelEightDirectionAimingObjects2.length = 0;
gdjs.Level2Code.GDPanelEightDirectionAimingObjects3.length = 0;
gdjs.Level2Code.GDPanelEightDirectionAimingObjects4.length = 0;
gdjs.Level2Code.GDPanelEightDirectionAimingObjects5.length = 0;
gdjs.Level2Code.GDPanelEightDirectionAimingObjects6.length = 0;
gdjs.Level2Code.GDCursorAimingObjects1.length = 0;
gdjs.Level2Code.GDCursorAimingObjects2.length = 0;
gdjs.Level2Code.GDCursorAimingObjects3.length = 0;
gdjs.Level2Code.GDCursorAimingObjects4.length = 0;
gdjs.Level2Code.GDCursorAimingObjects5.length = 0;
gdjs.Level2Code.GDCursorAimingObjects6.length = 0;
gdjs.Level2Code.GDEightDirectionAimingObjects1.length = 0;
gdjs.Level2Code.GDEightDirectionAimingObjects2.length = 0;
gdjs.Level2Code.GDEightDirectionAimingObjects3.length = 0;
gdjs.Level2Code.GDEightDirectionAimingObjects4.length = 0;
gdjs.Level2Code.GDEightDirectionAimingObjects5.length = 0;
gdjs.Level2Code.GDEightDirectionAimingObjects6.length = 0;
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects1.length = 0;
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length = 0;
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length = 0;
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4.length = 0;
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5.length = 0;
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects6.length = 0;
gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects1.length = 0;
gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects2.length = 0;
gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3.length = 0;
gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects4.length = 0;
gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects5.length = 0;
gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects6.length = 0;
gdjs.Level2Code.GDPauseObjects1.length = 0;
gdjs.Level2Code.GDPauseObjects2.length = 0;
gdjs.Level2Code.GDPauseObjects3.length = 0;
gdjs.Level2Code.GDPauseObjects4.length = 0;
gdjs.Level2Code.GDPauseObjects5.length = 0;
gdjs.Level2Code.GDPauseObjects6.length = 0;
gdjs.Level2Code.GDPanelResultsObjects1.length = 0;
gdjs.Level2Code.GDPanelResultsObjects2.length = 0;
gdjs.Level2Code.GDPanelResultsObjects3.length = 0;
gdjs.Level2Code.GDPanelResultsObjects4.length = 0;
gdjs.Level2Code.GDPanelResultsObjects5.length = 0;
gdjs.Level2Code.GDPanelResultsObjects6.length = 0;
gdjs.Level2Code.GDPanelTimeObjects1.length = 0;
gdjs.Level2Code.GDPanelTimeObjects2.length = 0;
gdjs.Level2Code.GDPanelTimeObjects3.length = 0;
gdjs.Level2Code.GDPanelTimeObjects4.length = 0;
gdjs.Level2Code.GDPanelTimeObjects5.length = 0;
gdjs.Level2Code.GDPanelTimeObjects6.length = 0;
gdjs.Level2Code.GDPanelEnemiesDefeatedObjects1.length = 0;
gdjs.Level2Code.GDPanelEnemiesDefeatedObjects2.length = 0;
gdjs.Level2Code.GDPanelEnemiesDefeatedObjects3.length = 0;
gdjs.Level2Code.GDPanelEnemiesDefeatedObjects4.length = 0;
gdjs.Level2Code.GDPanelEnemiesDefeatedObjects5.length = 0;
gdjs.Level2Code.GDPanelEnemiesDefeatedObjects6.length = 0;
gdjs.Level2Code.GDPanelDamageTakenObjects1.length = 0;
gdjs.Level2Code.GDPanelDamageTakenObjects2.length = 0;
gdjs.Level2Code.GDPanelDamageTakenObjects3.length = 0;
gdjs.Level2Code.GDPanelDamageTakenObjects4.length = 0;
gdjs.Level2Code.GDPanelDamageTakenObjects5.length = 0;
gdjs.Level2Code.GDPanelDamageTakenObjects6.length = 0;
gdjs.Level2Code.GDResultsObjects1.length = 0;
gdjs.Level2Code.GDResultsObjects2.length = 0;
gdjs.Level2Code.GDResultsObjects3.length = 0;
gdjs.Level2Code.GDResultsObjects4.length = 0;
gdjs.Level2Code.GDResultsObjects5.length = 0;
gdjs.Level2Code.GDResultsObjects6.length = 0;
gdjs.Level2Code.GDTimeObjects1.length = 0;
gdjs.Level2Code.GDTimeObjects2.length = 0;
gdjs.Level2Code.GDTimeObjects3.length = 0;
gdjs.Level2Code.GDTimeObjects4.length = 0;
gdjs.Level2Code.GDTimeObjects5.length = 0;
gdjs.Level2Code.GDTimeObjects6.length = 0;
gdjs.Level2Code.GDEnemies_9595DefeatedObjects1.length = 0;
gdjs.Level2Code.GDEnemies_9595DefeatedObjects2.length = 0;
gdjs.Level2Code.GDEnemies_9595DefeatedObjects3.length = 0;
gdjs.Level2Code.GDEnemies_9595DefeatedObjects4.length = 0;
gdjs.Level2Code.GDEnemies_9595DefeatedObjects5.length = 0;
gdjs.Level2Code.GDEnemies_9595DefeatedObjects6.length = 0;
gdjs.Level2Code.GDAttempsObjects1.length = 0;
gdjs.Level2Code.GDAttempsObjects2.length = 0;
gdjs.Level2Code.GDAttempsObjects3.length = 0;
gdjs.Level2Code.GDAttempsObjects4.length = 0;
gdjs.Level2Code.GDAttempsObjects5.length = 0;
gdjs.Level2Code.GDAttempsObjects6.length = 0;
gdjs.Level2Code.GDDamage_9595TakenObjects1.length = 0;
gdjs.Level2Code.GDDamage_9595TakenObjects2.length = 0;
gdjs.Level2Code.GDDamage_9595TakenObjects3.length = 0;
gdjs.Level2Code.GDDamage_9595TakenObjects4.length = 0;
gdjs.Level2Code.GDDamage_9595TakenObjects5.length = 0;
gdjs.Level2Code.GDDamage_9595TakenObjects6.length = 0;
gdjs.Level2Code.GDHeader2Objects1.length = 0;
gdjs.Level2Code.GDHeader2Objects2.length = 0;
gdjs.Level2Code.GDHeader2Objects3.length = 0;
gdjs.Level2Code.GDHeader2Objects4.length = 0;
gdjs.Level2Code.GDHeader2Objects5.length = 0;
gdjs.Level2Code.GDHeader2Objects6.length = 0;
gdjs.Level2Code.GDPanelNextLevelObjects1.length = 0;
gdjs.Level2Code.GDPanelNextLevelObjects2.length = 0;
gdjs.Level2Code.GDPanelNextLevelObjects3.length = 0;
gdjs.Level2Code.GDPanelNextLevelObjects4.length = 0;
gdjs.Level2Code.GDPanelNextLevelObjects5.length = 0;
gdjs.Level2Code.GDPanelNextLevelObjects6.length = 0;
gdjs.Level2Code.GDPlay2Objects1.length = 0;
gdjs.Level2Code.GDPlay2Objects2.length = 0;
gdjs.Level2Code.GDPlay2Objects3.length = 0;
gdjs.Level2Code.GDPlay2Objects4.length = 0;
gdjs.Level2Code.GDPlay2Objects5.length = 0;
gdjs.Level2Code.GDPlay2Objects6.length = 0;
gdjs.Level2Code.GDHome2Objects1.length = 0;
gdjs.Level2Code.GDHome2Objects2.length = 0;
gdjs.Level2Code.GDHome2Objects3.length = 0;
gdjs.Level2Code.GDHome2Objects4.length = 0;
gdjs.Level2Code.GDHome2Objects5.length = 0;
gdjs.Level2Code.GDHome2Objects6.length = 0;
gdjs.Level2Code.GDArrowObjects1.length = 0;
gdjs.Level2Code.GDArrowObjects2.length = 0;
gdjs.Level2Code.GDArrowObjects3.length = 0;
gdjs.Level2Code.GDArrowObjects4.length = 0;
gdjs.Level2Code.GDArrowObjects5.length = 0;
gdjs.Level2Code.GDArrowObjects6.length = 0;
gdjs.Level2Code.GDPauseButtonObjects1.length = 0;
gdjs.Level2Code.GDPauseButtonObjects2.length = 0;
gdjs.Level2Code.GDPauseButtonObjects3.length = 0;
gdjs.Level2Code.GDPauseButtonObjects4.length = 0;
gdjs.Level2Code.GDPauseButtonObjects5.length = 0;
gdjs.Level2Code.GDPauseButtonObjects6.length = 0;
gdjs.Level2Code.GDRestartButtonObjects1.length = 0;
gdjs.Level2Code.GDRestartButtonObjects2.length = 0;
gdjs.Level2Code.GDRestartButtonObjects3.length = 0;
gdjs.Level2Code.GDRestartButtonObjects4.length = 0;
gdjs.Level2Code.GDRestartButtonObjects5.length = 0;
gdjs.Level2Code.GDRestartButtonObjects6.length = 0;
gdjs.Level2Code.GDResumeButtonObjects1.length = 0;
gdjs.Level2Code.GDResumeButtonObjects2.length = 0;
gdjs.Level2Code.GDResumeButtonObjects3.length = 0;
gdjs.Level2Code.GDResumeButtonObjects4.length = 0;
gdjs.Level2Code.GDResumeButtonObjects5.length = 0;
gdjs.Level2Code.GDResumeButtonObjects6.length = 0;
gdjs.Level2Code.GDPausedTitleObjects1.length = 0;
gdjs.Level2Code.GDPausedTitleObjects2.length = 0;
gdjs.Level2Code.GDPausedTitleObjects3.length = 0;
gdjs.Level2Code.GDPausedTitleObjects4.length = 0;
gdjs.Level2Code.GDPausedTitleObjects5.length = 0;
gdjs.Level2Code.GDPausedTitleObjects6.length = 0;
gdjs.Level2Code.GDTutorialButtonObjects1.length = 0;
gdjs.Level2Code.GDTutorialButtonObjects2.length = 0;
gdjs.Level2Code.GDTutorialButtonObjects3.length = 0;
gdjs.Level2Code.GDTutorialButtonObjects4.length = 0;
gdjs.Level2Code.GDTutorialButtonObjects5.length = 0;
gdjs.Level2Code.GDTutorialButtonObjects6.length = 0;
gdjs.Level2Code.GDTutorialBackButtonObjects1.length = 0;
gdjs.Level2Code.GDTutorialBackButtonObjects2.length = 0;
gdjs.Level2Code.GDTutorialBackButtonObjects3.length = 0;
gdjs.Level2Code.GDTutorialBackButtonObjects4.length = 0;
gdjs.Level2Code.GDTutorialBackButtonObjects5.length = 0;
gdjs.Level2Code.GDTutorialBackButtonObjects6.length = 0;
gdjs.Level2Code.GDTutorialTitleObjects1.length = 0;
gdjs.Level2Code.GDTutorialTitleObjects2.length = 0;
gdjs.Level2Code.GDTutorialTitleObjects3.length = 0;
gdjs.Level2Code.GDTutorialTitleObjects4.length = 0;
gdjs.Level2Code.GDTutorialTitleObjects5.length = 0;
gdjs.Level2Code.GDTutorialTitleObjects6.length = 0;
gdjs.Level2Code.GDTutorialTextObjects1.length = 0;
gdjs.Level2Code.GDTutorialTextObjects2.length = 0;
gdjs.Level2Code.GDTutorialTextObjects3.length = 0;
gdjs.Level2Code.GDTutorialTextObjects4.length = 0;
gdjs.Level2Code.GDTutorialTextObjects5.length = 0;
gdjs.Level2Code.GDTutorialTextObjects6.length = 0;
gdjs.Level2Code.GDTutorialPanelObjects1.length = 0;
gdjs.Level2Code.GDTutorialPanelObjects2.length = 0;
gdjs.Level2Code.GDTutorialPanelObjects3.length = 0;
gdjs.Level2Code.GDTutorialPanelObjects4.length = 0;
gdjs.Level2Code.GDTutorialPanelObjects5.length = 0;
gdjs.Level2Code.GDTutorialPanelObjects6.length = 0;
gdjs.Level2Code.GDLogoObjects1.length = 0;
gdjs.Level2Code.GDLogoObjects2.length = 0;
gdjs.Level2Code.GDLogoObjects3.length = 0;
gdjs.Level2Code.GDLogoObjects4.length = 0;
gdjs.Level2Code.GDLogoObjects5.length = 0;
gdjs.Level2Code.GDLogoObjects6.length = 0;
gdjs.Level2Code.GDTextOnlyLogoObjects1.length = 0;
gdjs.Level2Code.GDTextOnlyLogoObjects2.length = 0;
gdjs.Level2Code.GDTextOnlyLogoObjects3.length = 0;
gdjs.Level2Code.GDTextOnlyLogoObjects4.length = 0;
gdjs.Level2Code.GDTextOnlyLogoObjects5.length = 0;
gdjs.Level2Code.GDTextOnlyLogoObjects6.length = 0;

gdjs.Level2Code.eventsList43(runtimeScene);
gdjs.Level2Code.GDShellObjects1.length = 0;
gdjs.Level2Code.GDShellObjects2.length = 0;
gdjs.Level2Code.GDShellObjects3.length = 0;
gdjs.Level2Code.GDShellObjects4.length = 0;
gdjs.Level2Code.GDShellObjects5.length = 0;
gdjs.Level2Code.GDShellObjects6.length = 0;
gdjs.Level2Code.GDMaintilemapObjects1.length = 0;
gdjs.Level2Code.GDMaintilemapObjects2.length = 0;
gdjs.Level2Code.GDMaintilemapObjects3.length = 0;
gdjs.Level2Code.GDMaintilemapObjects4.length = 0;
gdjs.Level2Code.GDMaintilemapObjects5.length = 0;
gdjs.Level2Code.GDMaintilemapObjects6.length = 0;
gdjs.Level2Code.GDTree1Objects1.length = 0;
gdjs.Level2Code.GDTree1Objects2.length = 0;
gdjs.Level2Code.GDTree1Objects3.length = 0;
gdjs.Level2Code.GDTree1Objects4.length = 0;
gdjs.Level2Code.GDTree1Objects5.length = 0;
gdjs.Level2Code.GDTree1Objects6.length = 0;
gdjs.Level2Code.GDTree1_9595colour2Objects1.length = 0;
gdjs.Level2Code.GDTree1_9595colour2Objects2.length = 0;
gdjs.Level2Code.GDTree1_9595colour2Objects3.length = 0;
gdjs.Level2Code.GDTree1_9595colour2Objects4.length = 0;
gdjs.Level2Code.GDTree1_9595colour2Objects5.length = 0;
gdjs.Level2Code.GDTree1_9595colour2Objects6.length = 0;
gdjs.Level2Code.GDTree2Objects1.length = 0;
gdjs.Level2Code.GDTree2Objects2.length = 0;
gdjs.Level2Code.GDTree2Objects3.length = 0;
gdjs.Level2Code.GDTree2Objects4.length = 0;
gdjs.Level2Code.GDTree2Objects5.length = 0;
gdjs.Level2Code.GDTree2Objects6.length = 0;
gdjs.Level2Code.GDTree2_9595small_9595colour2Objects1.length = 0;
gdjs.Level2Code.GDTree2_9595small_9595colour2Objects2.length = 0;
gdjs.Level2Code.GDTree2_9595small_9595colour2Objects3.length = 0;
gdjs.Level2Code.GDTree2_9595small_9595colour2Objects4.length = 0;
gdjs.Level2Code.GDTree2_9595small_9595colour2Objects5.length = 0;
gdjs.Level2Code.GDTree2_9595small_9595colour2Objects6.length = 0;
gdjs.Level2Code.GDRock1Objects1.length = 0;
gdjs.Level2Code.GDRock1Objects2.length = 0;
gdjs.Level2Code.GDRock1Objects3.length = 0;
gdjs.Level2Code.GDRock1Objects4.length = 0;
gdjs.Level2Code.GDRock1Objects5.length = 0;
gdjs.Level2Code.GDRock1Objects6.length = 0;
gdjs.Level2Code.GDRock2Objects1.length = 0;
gdjs.Level2Code.GDRock2Objects2.length = 0;
gdjs.Level2Code.GDRock2Objects3.length = 0;
gdjs.Level2Code.GDRock2Objects4.length = 0;
gdjs.Level2Code.GDRock2Objects5.length = 0;
gdjs.Level2Code.GDRock2Objects6.length = 0;
gdjs.Level2Code.GDRock3Objects1.length = 0;
gdjs.Level2Code.GDRock3Objects2.length = 0;
gdjs.Level2Code.GDRock3Objects3.length = 0;
gdjs.Level2Code.GDRock3Objects4.length = 0;
gdjs.Level2Code.GDRock3Objects5.length = 0;
gdjs.Level2Code.GDRock3Objects6.length = 0;
gdjs.Level2Code.GDRock_9595colour2Objects1.length = 0;
gdjs.Level2Code.GDRock_9595colour2Objects2.length = 0;
gdjs.Level2Code.GDRock_9595colour2Objects3.length = 0;
gdjs.Level2Code.GDRock_9595colour2Objects4.length = 0;
gdjs.Level2Code.GDRock_9595colour2Objects5.length = 0;
gdjs.Level2Code.GDRock_9595colour2Objects6.length = 0;
gdjs.Level2Code.GDTree2_9595colour2Objects1.length = 0;
gdjs.Level2Code.GDTree2_9595colour2Objects2.length = 0;
gdjs.Level2Code.GDTree2_9595colour2Objects3.length = 0;
gdjs.Level2Code.GDTree2_9595colour2Objects4.length = 0;
gdjs.Level2Code.GDTree2_9595colour2Objects5.length = 0;
gdjs.Level2Code.GDTree2_9595colour2Objects6.length = 0;
gdjs.Level2Code.GDTentObjects1.length = 0;
gdjs.Level2Code.GDTentObjects2.length = 0;
gdjs.Level2Code.GDTentObjects3.length = 0;
gdjs.Level2Code.GDTentObjects4.length = 0;
gdjs.Level2Code.GDTentObjects5.length = 0;
gdjs.Level2Code.GDTentObjects6.length = 0;
gdjs.Level2Code.GDBuilding1Objects1.length = 0;
gdjs.Level2Code.GDBuilding1Objects2.length = 0;
gdjs.Level2Code.GDBuilding1Objects3.length = 0;
gdjs.Level2Code.GDBuilding1Objects4.length = 0;
gdjs.Level2Code.GDBuilding1Objects5.length = 0;
gdjs.Level2Code.GDBuilding1Objects6.length = 0;
gdjs.Level2Code.GDBuilding2Objects1.length = 0;
gdjs.Level2Code.GDBuilding2Objects2.length = 0;
gdjs.Level2Code.GDBuilding2Objects3.length = 0;
gdjs.Level2Code.GDBuilding2Objects4.length = 0;
gdjs.Level2Code.GDBuilding2Objects5.length = 0;
gdjs.Level2Code.GDBuilding2Objects6.length = 0;
gdjs.Level2Code.GDTent2Objects1.length = 0;
gdjs.Level2Code.GDTent2Objects2.length = 0;
gdjs.Level2Code.GDTent2Objects3.length = 0;
gdjs.Level2Code.GDTent2Objects4.length = 0;
gdjs.Level2Code.GDTent2Objects5.length = 0;
gdjs.Level2Code.GDTent2Objects6.length = 0;
gdjs.Level2Code.GDTent3Objects1.length = 0;
gdjs.Level2Code.GDTent3Objects2.length = 0;
gdjs.Level2Code.GDTent3Objects3.length = 0;
gdjs.Level2Code.GDTent3Objects4.length = 0;
gdjs.Level2Code.GDTent3Objects5.length = 0;
gdjs.Level2Code.GDTent3Objects6.length = 0;
gdjs.Level2Code.GDFortifications1Objects1.length = 0;
gdjs.Level2Code.GDFortifications1Objects2.length = 0;
gdjs.Level2Code.GDFortifications1Objects3.length = 0;
gdjs.Level2Code.GDFortifications1Objects4.length = 0;
gdjs.Level2Code.GDFortifications1Objects5.length = 0;
gdjs.Level2Code.GDFortifications1Objects6.length = 0;
gdjs.Level2Code.GDForifications_95952Objects1.length = 0;
gdjs.Level2Code.GDForifications_95952Objects2.length = 0;
gdjs.Level2Code.GDForifications_95952Objects3.length = 0;
gdjs.Level2Code.GDForifications_95952Objects4.length = 0;
gdjs.Level2Code.GDForifications_95952Objects5.length = 0;
gdjs.Level2Code.GDForifications_95952Objects6.length = 0;
gdjs.Level2Code.GDForifications1_9595circleObjects1.length = 0;
gdjs.Level2Code.GDForifications1_9595circleObjects2.length = 0;
gdjs.Level2Code.GDForifications1_9595circleObjects3.length = 0;
gdjs.Level2Code.GDForifications1_9595circleObjects4.length = 0;
gdjs.Level2Code.GDForifications1_9595circleObjects5.length = 0;
gdjs.Level2Code.GDForifications1_9595circleObjects6.length = 0;
gdjs.Level2Code.GDWooding_9595buildingObjects1.length = 0;
gdjs.Level2Code.GDWooding_9595buildingObjects2.length = 0;
gdjs.Level2Code.GDWooding_9595buildingObjects3.length = 0;
gdjs.Level2Code.GDWooding_9595buildingObjects4.length = 0;
gdjs.Level2Code.GDWooding_9595buildingObjects5.length = 0;
gdjs.Level2Code.GDWooding_9595buildingObjects6.length = 0;
gdjs.Level2Code.GDWatchtowerObjects1.length = 0;
gdjs.Level2Code.GDWatchtowerObjects2.length = 0;
gdjs.Level2Code.GDWatchtowerObjects3.length = 0;
gdjs.Level2Code.GDWatchtowerObjects4.length = 0;
gdjs.Level2Code.GDWatchtowerObjects5.length = 0;
gdjs.Level2Code.GDWatchtowerObjects6.length = 0;
gdjs.Level2Code.GDBox1Objects1.length = 0;
gdjs.Level2Code.GDBox1Objects2.length = 0;
gdjs.Level2Code.GDBox1Objects3.length = 0;
gdjs.Level2Code.GDBox1Objects4.length = 0;
gdjs.Level2Code.GDBox1Objects5.length = 0;
gdjs.Level2Code.GDBox1Objects6.length = 0;
gdjs.Level2Code.GDGeneratorObjects1.length = 0;
gdjs.Level2Code.GDGeneratorObjects2.length = 0;
gdjs.Level2Code.GDGeneratorObjects3.length = 0;
gdjs.Level2Code.GDGeneratorObjects4.length = 0;
gdjs.Level2Code.GDGeneratorObjects5.length = 0;
gdjs.Level2Code.GDGeneratorObjects6.length = 0;
gdjs.Level2Code.GDBuilding_9595HilicoperpadObjects1.length = 0;
gdjs.Level2Code.GDBuilding_9595HilicoperpadObjects2.length = 0;
gdjs.Level2Code.GDBuilding_9595HilicoperpadObjects3.length = 0;
gdjs.Level2Code.GDBuilding_9595HilicoperpadObjects4.length = 0;
gdjs.Level2Code.GDBuilding_9595HilicoperpadObjects5.length = 0;
gdjs.Level2Code.GDBuilding_9595HilicoperpadObjects6.length = 0;
gdjs.Level2Code.GDDestroyed_9595buldingsObjects1.length = 0;
gdjs.Level2Code.GDDestroyed_9595buldingsObjects2.length = 0;
gdjs.Level2Code.GDDestroyed_9595buldingsObjects3.length = 0;
gdjs.Level2Code.GDDestroyed_9595buldingsObjects4.length = 0;
gdjs.Level2Code.GDDestroyed_9595buldingsObjects5.length = 0;
gdjs.Level2Code.GDDestroyed_9595buldingsObjects6.length = 0;
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects1.length = 0;
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects2.length = 0;
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects3.length = 0;
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects4.length = 0;
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects5.length = 0;
gdjs.Level2Code.GDEnemy_9595tank_9595bodyObjects6.length = 0;
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects1.length = 0;
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects2.length = 0;
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects3.length = 0;
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects4.length = 0;
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects5.length = 0;
gdjs.Level2Code.GDEnemy_9595tank_9595turretObjects6.length = 0;
gdjs.Level2Code.GDEnemy_9595spawnerObjects1.length = 0;
gdjs.Level2Code.GDEnemy_9595spawnerObjects2.length = 0;
gdjs.Level2Code.GDEnemy_9595spawnerObjects3.length = 0;
gdjs.Level2Code.GDEnemy_9595spawnerObjects4.length = 0;
gdjs.Level2Code.GDEnemy_9595spawnerObjects5.length = 0;
gdjs.Level2Code.GDEnemy_9595spawnerObjects6.length = 0;
gdjs.Level2Code.GDWayPointObjects1.length = 0;
gdjs.Level2Code.GDWayPointObjects2.length = 0;
gdjs.Level2Code.GDWayPointObjects3.length = 0;
gdjs.Level2Code.GDWayPointObjects4.length = 0;
gdjs.Level2Code.GDWayPointObjects5.length = 0;
gdjs.Level2Code.GDWayPointObjects6.length = 0;
gdjs.Level2Code.GDUpMarkerObjects1.length = 0;
gdjs.Level2Code.GDUpMarkerObjects2.length = 0;
gdjs.Level2Code.GDUpMarkerObjects3.length = 0;
gdjs.Level2Code.GDUpMarkerObjects4.length = 0;
gdjs.Level2Code.GDUpMarkerObjects5.length = 0;
gdjs.Level2Code.GDUpMarkerObjects6.length = 0;
gdjs.Level2Code.GDDownMarkerObjects1.length = 0;
gdjs.Level2Code.GDDownMarkerObjects2.length = 0;
gdjs.Level2Code.GDDownMarkerObjects3.length = 0;
gdjs.Level2Code.GDDownMarkerObjects4.length = 0;
gdjs.Level2Code.GDDownMarkerObjects5.length = 0;
gdjs.Level2Code.GDDownMarkerObjects6.length = 0;
gdjs.Level2Code.GDEnemySpawnCheckPointObjects1.length = 0;
gdjs.Level2Code.GDEnemySpawnCheckPointObjects2.length = 0;
gdjs.Level2Code.GDEnemySpawnCheckPointObjects3.length = 0;
gdjs.Level2Code.GDEnemySpawnCheckPointObjects4.length = 0;
gdjs.Level2Code.GDEnemySpawnCheckPointObjects5.length = 0;
gdjs.Level2Code.GDEnemySpawnCheckPointObjects6.length = 0;
gdjs.Level2Code.GDExplosionObjects1.length = 0;
gdjs.Level2Code.GDExplosionObjects2.length = 0;
gdjs.Level2Code.GDExplosionObjects3.length = 0;
gdjs.Level2Code.GDExplosionObjects4.length = 0;
gdjs.Level2Code.GDExplosionObjects5.length = 0;
gdjs.Level2Code.GDExplosionObjects6.length = 0;
gdjs.Level2Code.GDExplosion2Objects1.length = 0;
gdjs.Level2Code.GDExplosion2Objects2.length = 0;
gdjs.Level2Code.GDExplosion2Objects3.length = 0;
gdjs.Level2Code.GDExplosion2Objects4.length = 0;
gdjs.Level2Code.GDExplosion2Objects5.length = 0;
gdjs.Level2Code.GDExplosion2Objects6.length = 0;
gdjs.Level2Code.GDExplosion3Objects1.length = 0;
gdjs.Level2Code.GDExplosion3Objects2.length = 0;
gdjs.Level2Code.GDExplosion3Objects3.length = 0;
gdjs.Level2Code.GDExplosion3Objects4.length = 0;
gdjs.Level2Code.GDExplosion3Objects5.length = 0;
gdjs.Level2Code.GDExplosion3Objects6.length = 0;
gdjs.Level2Code.GDExplosion4Objects1.length = 0;
gdjs.Level2Code.GDExplosion4Objects2.length = 0;
gdjs.Level2Code.GDExplosion4Objects3.length = 0;
gdjs.Level2Code.GDExplosion4Objects4.length = 0;
gdjs.Level2Code.GDExplosion4Objects5.length = 0;
gdjs.Level2Code.GDExplosion4Objects6.length = 0;
gdjs.Level2Code.GDWaterExplosionObjects1.length = 0;
gdjs.Level2Code.GDWaterExplosionObjects2.length = 0;
gdjs.Level2Code.GDWaterExplosionObjects3.length = 0;
gdjs.Level2Code.GDWaterExplosionObjects4.length = 0;
gdjs.Level2Code.GDWaterExplosionObjects5.length = 0;
gdjs.Level2Code.GDWaterExplosionObjects6.length = 0;
gdjs.Level2Code.GDExplosion5Objects1.length = 0;
gdjs.Level2Code.GDExplosion5Objects2.length = 0;
gdjs.Level2Code.GDExplosion5Objects3.length = 0;
gdjs.Level2Code.GDExplosion5Objects4.length = 0;
gdjs.Level2Code.GDExplosion5Objects5.length = 0;
gdjs.Level2Code.GDExplosion5Objects6.length = 0;
gdjs.Level2Code.GDPlayerHealthBarObjects1.length = 0;
gdjs.Level2Code.GDPlayerHealthBarObjects2.length = 0;
gdjs.Level2Code.GDPlayerHealthBarObjects3.length = 0;
gdjs.Level2Code.GDPlayerHealthBarObjects4.length = 0;
gdjs.Level2Code.GDPlayerHealthBarObjects5.length = 0;
gdjs.Level2Code.GDPlayerHealthBarObjects6.length = 0;
gdjs.Level2Code.GDEnemyHealthBarObjects1.length = 0;
gdjs.Level2Code.GDEnemyHealthBarObjects2.length = 0;
gdjs.Level2Code.GDEnemyHealthBarObjects3.length = 0;
gdjs.Level2Code.GDEnemyHealthBarObjects4.length = 0;
gdjs.Level2Code.GDEnemyHealthBarObjects5.length = 0;
gdjs.Level2Code.GDEnemyHealthBarObjects6.length = 0;
gdjs.Level2Code.GDBulletObjects1.length = 0;
gdjs.Level2Code.GDBulletObjects2.length = 0;
gdjs.Level2Code.GDBulletObjects3.length = 0;
gdjs.Level2Code.GDBulletObjects4.length = 0;
gdjs.Level2Code.GDBulletObjects5.length = 0;
gdjs.Level2Code.GDBulletObjects6.length = 0;
gdjs.Level2Code.GDBuilding5Objects1.length = 0;
gdjs.Level2Code.GDBuilding5Objects2.length = 0;
gdjs.Level2Code.GDBuilding5Objects3.length = 0;
gdjs.Level2Code.GDBuilding5Objects4.length = 0;
gdjs.Level2Code.GDBuilding5Objects5.length = 0;
gdjs.Level2Code.GDBuilding5Objects6.length = 0;
gdjs.Level2Code.GDMedCenterObjects1.length = 0;
gdjs.Level2Code.GDMedCenterObjects2.length = 0;
gdjs.Level2Code.GDMedCenterObjects3.length = 0;
gdjs.Level2Code.GDMedCenterObjects4.length = 0;
gdjs.Level2Code.GDMedCenterObjects5.length = 0;
gdjs.Level2Code.GDMedCenterObjects6.length = 0;
gdjs.Level2Code.GDLargeTentObjects1.length = 0;
gdjs.Level2Code.GDLargeTentObjects2.length = 0;
gdjs.Level2Code.GDLargeTentObjects3.length = 0;
gdjs.Level2Code.GDLargeTentObjects4.length = 0;
gdjs.Level2Code.GDLargeTentObjects5.length = 0;
gdjs.Level2Code.GDLargeTentObjects6.length = 0;
gdjs.Level2Code.GDCommandCenterObjects1.length = 0;
gdjs.Level2Code.GDCommandCenterObjects2.length = 0;
gdjs.Level2Code.GDCommandCenterObjects3.length = 0;
gdjs.Level2Code.GDCommandCenterObjects4.length = 0;
gdjs.Level2Code.GDCommandCenterObjects5.length = 0;
gdjs.Level2Code.GDCommandCenterObjects6.length = 0;
gdjs.Level2Code.GDAreYouSureObjects1.length = 0;
gdjs.Level2Code.GDAreYouSureObjects2.length = 0;
gdjs.Level2Code.GDAreYouSureObjects3.length = 0;
gdjs.Level2Code.GDAreYouSureObjects4.length = 0;
gdjs.Level2Code.GDAreYouSureObjects5.length = 0;
gdjs.Level2Code.GDAreYouSureObjects6.length = 0;
gdjs.Level2Code.GDPanelAreYouSureObjects1.length = 0;
gdjs.Level2Code.GDPanelAreYouSureObjects2.length = 0;
gdjs.Level2Code.GDPanelAreYouSureObjects3.length = 0;
gdjs.Level2Code.GDPanelAreYouSureObjects4.length = 0;
gdjs.Level2Code.GDPanelAreYouSureObjects5.length = 0;
gdjs.Level2Code.GDPanelAreYouSureObjects6.length = 0;
gdjs.Level2Code.GDPanelYesObjects1.length = 0;
gdjs.Level2Code.GDPanelYesObjects2.length = 0;
gdjs.Level2Code.GDPanelYesObjects3.length = 0;
gdjs.Level2Code.GDPanelYesObjects4.length = 0;
gdjs.Level2Code.GDPanelYesObjects5.length = 0;
gdjs.Level2Code.GDPanelYesObjects6.length = 0;
gdjs.Level2Code.GDAnswerYesObjects1.length = 0;
gdjs.Level2Code.GDAnswerYesObjects2.length = 0;
gdjs.Level2Code.GDAnswerYesObjects3.length = 0;
gdjs.Level2Code.GDAnswerYesObjects4.length = 0;
gdjs.Level2Code.GDAnswerYesObjects5.length = 0;
gdjs.Level2Code.GDAnswerYesObjects6.length = 0;
gdjs.Level2Code.GDSpawnStarterObjects1.length = 0;
gdjs.Level2Code.GDSpawnStarterObjects2.length = 0;
gdjs.Level2Code.GDSpawnStarterObjects3.length = 0;
gdjs.Level2Code.GDSpawnStarterObjects4.length = 0;
gdjs.Level2Code.GDSpawnStarterObjects5.length = 0;
gdjs.Level2Code.GDSpawnStarterObjects6.length = 0;
gdjs.Level2Code.GDStarObjects1.length = 0;
gdjs.Level2Code.GDStarObjects2.length = 0;
gdjs.Level2Code.GDStarObjects3.length = 0;
gdjs.Level2Code.GDStarObjects4.length = 0;
gdjs.Level2Code.GDStarObjects5.length = 0;
gdjs.Level2Code.GDStarObjects6.length = 0;
gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects1.length = 0;
gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects2.length = 0;
gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects3.length = 0;
gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects4.length = 0;
gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects5.length = 0;
gdjs.Level2Code.GDHard_9595Tank_9595SpawnerObjects6.length = 0;
gdjs.Level2Code.GDDownLeftMarkerObjects1.length = 0;
gdjs.Level2Code.GDDownLeftMarkerObjects2.length = 0;
gdjs.Level2Code.GDDownLeftMarkerObjects3.length = 0;
gdjs.Level2Code.GDDownLeftMarkerObjects4.length = 0;
gdjs.Level2Code.GDDownLeftMarkerObjects5.length = 0;
gdjs.Level2Code.GDDownLeftMarkerObjects6.length = 0;
gdjs.Level2Code.GDDownRightMarkerObjects1.length = 0;
gdjs.Level2Code.GDDownRightMarkerObjects2.length = 0;
gdjs.Level2Code.GDDownRightMarkerObjects3.length = 0;
gdjs.Level2Code.GDDownRightMarkerObjects4.length = 0;
gdjs.Level2Code.GDDownRightMarkerObjects5.length = 0;
gdjs.Level2Code.GDDownRightMarkerObjects6.length = 0;
gdjs.Level2Code.GDRightMarkerObjects1.length = 0;
gdjs.Level2Code.GDRightMarkerObjects2.length = 0;
gdjs.Level2Code.GDRightMarkerObjects3.length = 0;
gdjs.Level2Code.GDRightMarkerObjects4.length = 0;
gdjs.Level2Code.GDRightMarkerObjects5.length = 0;
gdjs.Level2Code.GDRightMarkerObjects6.length = 0;
gdjs.Level2Code.GDLeftMarkerObjects1.length = 0;
gdjs.Level2Code.GDLeftMarkerObjects2.length = 0;
gdjs.Level2Code.GDLeftMarkerObjects3.length = 0;
gdjs.Level2Code.GDLeftMarkerObjects4.length = 0;
gdjs.Level2Code.GDLeftMarkerObjects5.length = 0;
gdjs.Level2Code.GDLeftMarkerObjects6.length = 0;
gdjs.Level2Code.GDUpLeftMarkerObjects1.length = 0;
gdjs.Level2Code.GDUpLeftMarkerObjects2.length = 0;
gdjs.Level2Code.GDUpLeftMarkerObjects3.length = 0;
gdjs.Level2Code.GDUpLeftMarkerObjects4.length = 0;
gdjs.Level2Code.GDUpLeftMarkerObjects5.length = 0;
gdjs.Level2Code.GDUpLeftMarkerObjects6.length = 0;
gdjs.Level2Code.GDUpRightMarkerObjects1.length = 0;
gdjs.Level2Code.GDUpRightMarkerObjects2.length = 0;
gdjs.Level2Code.GDUpRightMarkerObjects3.length = 0;
gdjs.Level2Code.GDUpRightMarkerObjects4.length = 0;
gdjs.Level2Code.GDUpRightMarkerObjects5.length = 0;
gdjs.Level2Code.GDUpRightMarkerObjects6.length = 0;
gdjs.Level2Code.GDPlayerStatsObjects1.length = 0;
gdjs.Level2Code.GDPlayerStatsObjects2.length = 0;
gdjs.Level2Code.GDPlayerStatsObjects3.length = 0;
gdjs.Level2Code.GDPlayerStatsObjects4.length = 0;
gdjs.Level2Code.GDPlayerStatsObjects5.length = 0;
gdjs.Level2Code.GDPlayerStatsObjects6.length = 0;
gdjs.Level2Code.GDBossTankSpawnerObjects1.length = 0;
gdjs.Level2Code.GDBossTankSpawnerObjects2.length = 0;
gdjs.Level2Code.GDBossTankSpawnerObjects3.length = 0;
gdjs.Level2Code.GDBossTankSpawnerObjects4.length = 0;
gdjs.Level2Code.GDBossTankSpawnerObjects5.length = 0;
gdjs.Level2Code.GDBossTankSpawnerObjects6.length = 0;
gdjs.Level2Code.GDTransitionObjects1.length = 0;
gdjs.Level2Code.GDTransitionObjects2.length = 0;
gdjs.Level2Code.GDTransitionObjects3.length = 0;
gdjs.Level2Code.GDTransitionObjects4.length = 0;
gdjs.Level2Code.GDTransitionObjects5.length = 0;
gdjs.Level2Code.GDTransitionObjects6.length = 0;
gdjs.Level2Code.GDStarSpawnPointObjects1.length = 0;
gdjs.Level2Code.GDStarSpawnPointObjects2.length = 0;
gdjs.Level2Code.GDStarSpawnPointObjects3.length = 0;
gdjs.Level2Code.GDStarSpawnPointObjects4.length = 0;
gdjs.Level2Code.GDStarSpawnPointObjects5.length = 0;
gdjs.Level2Code.GDStarSpawnPointObjects6.length = 0;
gdjs.Level2Code.GDCollectAllStarsObjects1.length = 0;
gdjs.Level2Code.GDCollectAllStarsObjects2.length = 0;
gdjs.Level2Code.GDCollectAllStarsObjects3.length = 0;
gdjs.Level2Code.GDCollectAllStarsObjects4.length = 0;
gdjs.Level2Code.GDCollectAllStarsObjects5.length = 0;
gdjs.Level2Code.GDCollectAllStarsObjects6.length = 0;
gdjs.Level2Code.GDHardSpawnStarterObjects1.length = 0;
gdjs.Level2Code.GDHardSpawnStarterObjects2.length = 0;
gdjs.Level2Code.GDHardSpawnStarterObjects3.length = 0;
gdjs.Level2Code.GDHardSpawnStarterObjects4.length = 0;
gdjs.Level2Code.GDHardSpawnStarterObjects5.length = 0;
gdjs.Level2Code.GDHardSpawnStarterObjects6.length = 0;
gdjs.Level2Code.GDHealthPickUpObjects1.length = 0;
gdjs.Level2Code.GDHealthPickUpObjects2.length = 0;
gdjs.Level2Code.GDHealthPickUpObjects3.length = 0;
gdjs.Level2Code.GDHealthPickUpObjects4.length = 0;
gdjs.Level2Code.GDHealthPickUpObjects5.length = 0;
gdjs.Level2Code.GDHealthPickUpObjects6.length = 0;
gdjs.Level2Code.GDHealthUpgradeObjects1.length = 0;
gdjs.Level2Code.GDHealthUpgradeObjects2.length = 0;
gdjs.Level2Code.GDHealthUpgradeObjects3.length = 0;
gdjs.Level2Code.GDHealthUpgradeObjects4.length = 0;
gdjs.Level2Code.GDHealthUpgradeObjects5.length = 0;
gdjs.Level2Code.GDHealthUpgradeObjects6.length = 0;
gdjs.Level2Code.GDBossSpawnStarterObjects1.length = 0;
gdjs.Level2Code.GDBossSpawnStarterObjects2.length = 0;
gdjs.Level2Code.GDBossSpawnStarterObjects3.length = 0;
gdjs.Level2Code.GDBossSpawnStarterObjects4.length = 0;
gdjs.Level2Code.GDBossSpawnStarterObjects5.length = 0;
gdjs.Level2Code.GDBossSpawnStarterObjects6.length = 0;
gdjs.Level2Code.GDHealthPickUp2Objects1.length = 0;
gdjs.Level2Code.GDHealthPickUp2Objects2.length = 0;
gdjs.Level2Code.GDHealthPickUp2Objects3.length = 0;
gdjs.Level2Code.GDHealthPickUp2Objects4.length = 0;
gdjs.Level2Code.GDHealthPickUp2Objects5.length = 0;
gdjs.Level2Code.GDHealthPickUp2Objects6.length = 0;
gdjs.Level2Code.GDExtraEnemySpawnerObjects1.length = 0;
gdjs.Level2Code.GDExtraEnemySpawnerObjects2.length = 0;
gdjs.Level2Code.GDExtraEnemySpawnerObjects3.length = 0;
gdjs.Level2Code.GDExtraEnemySpawnerObjects4.length = 0;
gdjs.Level2Code.GDExtraEnemySpawnerObjects5.length = 0;
gdjs.Level2Code.GDExtraEnemySpawnerObjects6.length = 0;
gdjs.Level2Code.GDRightDirectionArrowChangerObjects1.length = 0;
gdjs.Level2Code.GDRightDirectionArrowChangerObjects2.length = 0;
gdjs.Level2Code.GDRightDirectionArrowChangerObjects3.length = 0;
gdjs.Level2Code.GDRightDirectionArrowChangerObjects4.length = 0;
gdjs.Level2Code.GDRightDirectionArrowChangerObjects5.length = 0;
gdjs.Level2Code.GDRightDirectionArrowChangerObjects6.length = 0;
gdjs.Level2Code.GDLeftDirectionArrowChangerObjects1.length = 0;
gdjs.Level2Code.GDLeftDirectionArrowChangerObjects2.length = 0;
gdjs.Level2Code.GDLeftDirectionArrowChangerObjects3.length = 0;
gdjs.Level2Code.GDLeftDirectionArrowChangerObjects4.length = 0;
gdjs.Level2Code.GDLeftDirectionArrowChangerObjects5.length = 0;
gdjs.Level2Code.GDLeftDirectionArrowChangerObjects6.length = 0;
gdjs.Level2Code.GDDownDirectionArrowChangerObjects1.length = 0;
gdjs.Level2Code.GDDownDirectionArrowChangerObjects2.length = 0;
gdjs.Level2Code.GDDownDirectionArrowChangerObjects3.length = 0;
gdjs.Level2Code.GDDownDirectionArrowChangerObjects4.length = 0;
gdjs.Level2Code.GDDownDirectionArrowChangerObjects5.length = 0;
gdjs.Level2Code.GDDownDirectionArrowChangerObjects6.length = 0;
gdjs.Level2Code.GDUpDirectionArrowChangerObjects1.length = 0;
gdjs.Level2Code.GDUpDirectionArrowChangerObjects2.length = 0;
gdjs.Level2Code.GDUpDirectionArrowChangerObjects3.length = 0;
gdjs.Level2Code.GDUpDirectionArrowChangerObjects4.length = 0;
gdjs.Level2Code.GDUpDirectionArrowChangerObjects5.length = 0;
gdjs.Level2Code.GDUpDirectionArrowChangerObjects6.length = 0;
gdjs.Level2Code.GDHelpArrowObjects1.length = 0;
gdjs.Level2Code.GDHelpArrowObjects2.length = 0;
gdjs.Level2Code.GDHelpArrowObjects3.length = 0;
gdjs.Level2Code.GDHelpArrowObjects4.length = 0;
gdjs.Level2Code.GDHelpArrowObjects5.length = 0;
gdjs.Level2Code.GDHelpArrowObjects6.length = 0;
gdjs.Level2Code.GDPanelResartObjects1.length = 0;
gdjs.Level2Code.GDPanelResartObjects2.length = 0;
gdjs.Level2Code.GDPanelResartObjects3.length = 0;
gdjs.Level2Code.GDPanelResartObjects4.length = 0;
gdjs.Level2Code.GDPanelResartObjects5.length = 0;
gdjs.Level2Code.GDPanelResartObjects6.length = 0;
gdjs.Level2Code.GDPanelObjects1.length = 0;
gdjs.Level2Code.GDPanelObjects2.length = 0;
gdjs.Level2Code.GDPanelObjects3.length = 0;
gdjs.Level2Code.GDPanelObjects4.length = 0;
gdjs.Level2Code.GDPanelObjects5.length = 0;
gdjs.Level2Code.GDPanelObjects6.length = 0;
gdjs.Level2Code.GDBackObjects1.length = 0;
gdjs.Level2Code.GDBackObjects2.length = 0;
gdjs.Level2Code.GDBackObjects3.length = 0;
gdjs.Level2Code.GDBackObjects4.length = 0;
gdjs.Level2Code.GDBackObjects5.length = 0;
gdjs.Level2Code.GDBackObjects6.length = 0;
gdjs.Level2Code.GDPlayObjects1.length = 0;
gdjs.Level2Code.GDPlayObjects2.length = 0;
gdjs.Level2Code.GDPlayObjects3.length = 0;
gdjs.Level2Code.GDPlayObjects4.length = 0;
gdjs.Level2Code.GDPlayObjects5.length = 0;
gdjs.Level2Code.GDPlayObjects6.length = 0;
gdjs.Level2Code.GDSoundONObjects1.length = 0;
gdjs.Level2Code.GDSoundONObjects2.length = 0;
gdjs.Level2Code.GDSoundONObjects3.length = 0;
gdjs.Level2Code.GDSoundONObjects4.length = 0;
gdjs.Level2Code.GDSoundONObjects5.length = 0;
gdjs.Level2Code.GDSoundONObjects6.length = 0;
gdjs.Level2Code.GDSoundOffObjects1.length = 0;
gdjs.Level2Code.GDSoundOffObjects2.length = 0;
gdjs.Level2Code.GDSoundOffObjects3.length = 0;
gdjs.Level2Code.GDSoundOffObjects4.length = 0;
gdjs.Level2Code.GDSoundOffObjects5.length = 0;
gdjs.Level2Code.GDSoundOffObjects6.length = 0;
gdjs.Level2Code.GDHomeObjects1.length = 0;
gdjs.Level2Code.GDHomeObjects2.length = 0;
gdjs.Level2Code.GDHomeObjects3.length = 0;
gdjs.Level2Code.GDHomeObjects4.length = 0;
gdjs.Level2Code.GDHomeObjects5.length = 0;
gdjs.Level2Code.GDHomeObjects6.length = 0;
gdjs.Level2Code.GDQuitObjects1.length = 0;
gdjs.Level2Code.GDQuitObjects2.length = 0;
gdjs.Level2Code.GDQuitObjects3.length = 0;
gdjs.Level2Code.GDQuitObjects4.length = 0;
gdjs.Level2Code.GDQuitObjects5.length = 0;
gdjs.Level2Code.GDQuitObjects6.length = 0;
gdjs.Level2Code.GDPanelHomeObjects1.length = 0;
gdjs.Level2Code.GDPanelHomeObjects2.length = 0;
gdjs.Level2Code.GDPanelHomeObjects3.length = 0;
gdjs.Level2Code.GDPanelHomeObjects4.length = 0;
gdjs.Level2Code.GDPanelHomeObjects5.length = 0;
gdjs.Level2Code.GDPanelHomeObjects6.length = 0;
gdjs.Level2Code.GDPanelPlayObjects1.length = 0;
gdjs.Level2Code.GDPanelPlayObjects2.length = 0;
gdjs.Level2Code.GDPanelPlayObjects3.length = 0;
gdjs.Level2Code.GDPanelPlayObjects4.length = 0;
gdjs.Level2Code.GDPanelPlayObjects5.length = 0;
gdjs.Level2Code.GDPanelPlayObjects6.length = 0;
gdjs.Level2Code.GDUICornerObjects1.length = 0;
gdjs.Level2Code.GDUICornerObjects2.length = 0;
gdjs.Level2Code.GDUICornerObjects3.length = 0;
gdjs.Level2Code.GDUICornerObjects4.length = 0;
gdjs.Level2Code.GDUICornerObjects5.length = 0;
gdjs.Level2Code.GDUICornerObjects6.length = 0;
gdjs.Level2Code.GDSettingsObjects1.length = 0;
gdjs.Level2Code.GDSettingsObjects2.length = 0;
gdjs.Level2Code.GDSettingsObjects3.length = 0;
gdjs.Level2Code.GDSettingsObjects4.length = 0;
gdjs.Level2Code.GDSettingsObjects5.length = 0;
gdjs.Level2Code.GDSettingsObjects6.length = 0;
gdjs.Level2Code.GDHeaderObjects1.length = 0;
gdjs.Level2Code.GDHeaderObjects2.length = 0;
gdjs.Level2Code.GDHeaderObjects3.length = 0;
gdjs.Level2Code.GDHeaderObjects4.length = 0;
gdjs.Level2Code.GDHeaderObjects5.length = 0;
gdjs.Level2Code.GDHeaderObjects6.length = 0;
gdjs.Level2Code.GDPanelLevelsObjects1.length = 0;
gdjs.Level2Code.GDPanelLevelsObjects2.length = 0;
gdjs.Level2Code.GDPanelLevelsObjects3.length = 0;
gdjs.Level2Code.GDPanelLevelsObjects4.length = 0;
gdjs.Level2Code.GDPanelLevelsObjects5.length = 0;
gdjs.Level2Code.GDPanelLevelsObjects6.length = 0;
gdjs.Level2Code.GDLevelsObjects1.length = 0;
gdjs.Level2Code.GDLevelsObjects2.length = 0;
gdjs.Level2Code.GDLevelsObjects3.length = 0;
gdjs.Level2Code.GDLevelsObjects4.length = 0;
gdjs.Level2Code.GDLevelsObjects5.length = 0;
gdjs.Level2Code.GDLevelsObjects6.length = 0;
gdjs.Level2Code.GDLevelCompletedObjects1.length = 0;
gdjs.Level2Code.GDLevelCompletedObjects2.length = 0;
gdjs.Level2Code.GDLevelCompletedObjects3.length = 0;
gdjs.Level2Code.GDLevelCompletedObjects4.length = 0;
gdjs.Level2Code.GDLevelCompletedObjects5.length = 0;
gdjs.Level2Code.GDLevelCompletedObjects6.length = 0;
gdjs.Level2Code.GDGameOverObjects1.length = 0;
gdjs.Level2Code.GDGameOverObjects2.length = 0;
gdjs.Level2Code.GDGameOverObjects3.length = 0;
gdjs.Level2Code.GDGameOverObjects4.length = 0;
gdjs.Level2Code.GDGameOverObjects5.length = 0;
gdjs.Level2Code.GDGameOverObjects6.length = 0;
gdjs.Level2Code.GDRestartObjects1.length = 0;
gdjs.Level2Code.GDRestartObjects2.length = 0;
gdjs.Level2Code.GDRestartObjects3.length = 0;
gdjs.Level2Code.GDRestartObjects4.length = 0;
gdjs.Level2Code.GDRestartObjects5.length = 0;
gdjs.Level2Code.GDRestartObjects6.length = 0;
gdjs.Level2Code.GDShootingTypePanelObjects1.length = 0;
gdjs.Level2Code.GDShootingTypePanelObjects2.length = 0;
gdjs.Level2Code.GDShootingTypePanelObjects3.length = 0;
gdjs.Level2Code.GDShootingTypePanelObjects4.length = 0;
gdjs.Level2Code.GDShootingTypePanelObjects5.length = 0;
gdjs.Level2Code.GDShootingTypePanelObjects6.length = 0;
gdjs.Level2Code.GDPanelCursorAimingObjects1.length = 0;
gdjs.Level2Code.GDPanelCursorAimingObjects2.length = 0;
gdjs.Level2Code.GDPanelCursorAimingObjects3.length = 0;
gdjs.Level2Code.GDPanelCursorAimingObjects4.length = 0;
gdjs.Level2Code.GDPanelCursorAimingObjects5.length = 0;
gdjs.Level2Code.GDPanelCursorAimingObjects6.length = 0;
gdjs.Level2Code.GDPanelEightDirectionAimingObjects1.length = 0;
gdjs.Level2Code.GDPanelEightDirectionAimingObjects2.length = 0;
gdjs.Level2Code.GDPanelEightDirectionAimingObjects3.length = 0;
gdjs.Level2Code.GDPanelEightDirectionAimingObjects4.length = 0;
gdjs.Level2Code.GDPanelEightDirectionAimingObjects5.length = 0;
gdjs.Level2Code.GDPanelEightDirectionAimingObjects6.length = 0;
gdjs.Level2Code.GDCursorAimingObjects1.length = 0;
gdjs.Level2Code.GDCursorAimingObjects2.length = 0;
gdjs.Level2Code.GDCursorAimingObjects3.length = 0;
gdjs.Level2Code.GDCursorAimingObjects4.length = 0;
gdjs.Level2Code.GDCursorAimingObjects5.length = 0;
gdjs.Level2Code.GDCursorAimingObjects6.length = 0;
gdjs.Level2Code.GDEightDirectionAimingObjects1.length = 0;
gdjs.Level2Code.GDEightDirectionAimingObjects2.length = 0;
gdjs.Level2Code.GDEightDirectionAimingObjects3.length = 0;
gdjs.Level2Code.GDEightDirectionAimingObjects4.length = 0;
gdjs.Level2Code.GDEightDirectionAimingObjects5.length = 0;
gdjs.Level2Code.GDEightDirectionAimingObjects6.length = 0;
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects1.length = 0;
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects2.length = 0;
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects3.length = 0;
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects4.length = 0;
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects5.length = 0;
gdjs.Level2Code.GDPlayer_9595Tank_9595bodyObjects6.length = 0;
gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects1.length = 0;
gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects2.length = 0;
gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects3.length = 0;
gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects4.length = 0;
gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects5.length = 0;
gdjs.Level2Code.GDPlayer_9595tank_9595turrentObjects6.length = 0;
gdjs.Level2Code.GDPauseObjects1.length = 0;
gdjs.Level2Code.GDPauseObjects2.length = 0;
gdjs.Level2Code.GDPauseObjects3.length = 0;
gdjs.Level2Code.GDPauseObjects4.length = 0;
gdjs.Level2Code.GDPauseObjects5.length = 0;
gdjs.Level2Code.GDPauseObjects6.length = 0;
gdjs.Level2Code.GDPanelResultsObjects1.length = 0;
gdjs.Level2Code.GDPanelResultsObjects2.length = 0;
gdjs.Level2Code.GDPanelResultsObjects3.length = 0;
gdjs.Level2Code.GDPanelResultsObjects4.length = 0;
gdjs.Level2Code.GDPanelResultsObjects5.length = 0;
gdjs.Level2Code.GDPanelResultsObjects6.length = 0;
gdjs.Level2Code.GDPanelTimeObjects1.length = 0;
gdjs.Level2Code.GDPanelTimeObjects2.length = 0;
gdjs.Level2Code.GDPanelTimeObjects3.length = 0;
gdjs.Level2Code.GDPanelTimeObjects4.length = 0;
gdjs.Level2Code.GDPanelTimeObjects5.length = 0;
gdjs.Level2Code.GDPanelTimeObjects6.length = 0;
gdjs.Level2Code.GDPanelEnemiesDefeatedObjects1.length = 0;
gdjs.Level2Code.GDPanelEnemiesDefeatedObjects2.length = 0;
gdjs.Level2Code.GDPanelEnemiesDefeatedObjects3.length = 0;
gdjs.Level2Code.GDPanelEnemiesDefeatedObjects4.length = 0;
gdjs.Level2Code.GDPanelEnemiesDefeatedObjects5.length = 0;
gdjs.Level2Code.GDPanelEnemiesDefeatedObjects6.length = 0;
gdjs.Level2Code.GDPanelDamageTakenObjects1.length = 0;
gdjs.Level2Code.GDPanelDamageTakenObjects2.length = 0;
gdjs.Level2Code.GDPanelDamageTakenObjects3.length = 0;
gdjs.Level2Code.GDPanelDamageTakenObjects4.length = 0;
gdjs.Level2Code.GDPanelDamageTakenObjects5.length = 0;
gdjs.Level2Code.GDPanelDamageTakenObjects6.length = 0;
gdjs.Level2Code.GDResultsObjects1.length = 0;
gdjs.Level2Code.GDResultsObjects2.length = 0;
gdjs.Level2Code.GDResultsObjects3.length = 0;
gdjs.Level2Code.GDResultsObjects4.length = 0;
gdjs.Level2Code.GDResultsObjects5.length = 0;
gdjs.Level2Code.GDResultsObjects6.length = 0;
gdjs.Level2Code.GDTimeObjects1.length = 0;
gdjs.Level2Code.GDTimeObjects2.length = 0;
gdjs.Level2Code.GDTimeObjects3.length = 0;
gdjs.Level2Code.GDTimeObjects4.length = 0;
gdjs.Level2Code.GDTimeObjects5.length = 0;
gdjs.Level2Code.GDTimeObjects6.length = 0;
gdjs.Level2Code.GDEnemies_9595DefeatedObjects1.length = 0;
gdjs.Level2Code.GDEnemies_9595DefeatedObjects2.length = 0;
gdjs.Level2Code.GDEnemies_9595DefeatedObjects3.length = 0;
gdjs.Level2Code.GDEnemies_9595DefeatedObjects4.length = 0;
gdjs.Level2Code.GDEnemies_9595DefeatedObjects5.length = 0;
gdjs.Level2Code.GDEnemies_9595DefeatedObjects6.length = 0;
gdjs.Level2Code.GDAttempsObjects1.length = 0;
gdjs.Level2Code.GDAttempsObjects2.length = 0;
gdjs.Level2Code.GDAttempsObjects3.length = 0;
gdjs.Level2Code.GDAttempsObjects4.length = 0;
gdjs.Level2Code.GDAttempsObjects5.length = 0;
gdjs.Level2Code.GDAttempsObjects6.length = 0;
gdjs.Level2Code.GDDamage_9595TakenObjects1.length = 0;
gdjs.Level2Code.GDDamage_9595TakenObjects2.length = 0;
gdjs.Level2Code.GDDamage_9595TakenObjects3.length = 0;
gdjs.Level2Code.GDDamage_9595TakenObjects4.length = 0;
gdjs.Level2Code.GDDamage_9595TakenObjects5.length = 0;
gdjs.Level2Code.GDDamage_9595TakenObjects6.length = 0;
gdjs.Level2Code.GDHeader2Objects1.length = 0;
gdjs.Level2Code.GDHeader2Objects2.length = 0;
gdjs.Level2Code.GDHeader2Objects3.length = 0;
gdjs.Level2Code.GDHeader2Objects4.length = 0;
gdjs.Level2Code.GDHeader2Objects5.length = 0;
gdjs.Level2Code.GDHeader2Objects6.length = 0;
gdjs.Level2Code.GDPanelNextLevelObjects1.length = 0;
gdjs.Level2Code.GDPanelNextLevelObjects2.length = 0;
gdjs.Level2Code.GDPanelNextLevelObjects3.length = 0;
gdjs.Level2Code.GDPanelNextLevelObjects4.length = 0;
gdjs.Level2Code.GDPanelNextLevelObjects5.length = 0;
gdjs.Level2Code.GDPanelNextLevelObjects6.length = 0;
gdjs.Level2Code.GDPlay2Objects1.length = 0;
gdjs.Level2Code.GDPlay2Objects2.length = 0;
gdjs.Level2Code.GDPlay2Objects3.length = 0;
gdjs.Level2Code.GDPlay2Objects4.length = 0;
gdjs.Level2Code.GDPlay2Objects5.length = 0;
gdjs.Level2Code.GDPlay2Objects6.length = 0;
gdjs.Level2Code.GDHome2Objects1.length = 0;
gdjs.Level2Code.GDHome2Objects2.length = 0;
gdjs.Level2Code.GDHome2Objects3.length = 0;
gdjs.Level2Code.GDHome2Objects4.length = 0;
gdjs.Level2Code.GDHome2Objects5.length = 0;
gdjs.Level2Code.GDHome2Objects6.length = 0;
gdjs.Level2Code.GDArrowObjects1.length = 0;
gdjs.Level2Code.GDArrowObjects2.length = 0;
gdjs.Level2Code.GDArrowObjects3.length = 0;
gdjs.Level2Code.GDArrowObjects4.length = 0;
gdjs.Level2Code.GDArrowObjects5.length = 0;
gdjs.Level2Code.GDArrowObjects6.length = 0;
gdjs.Level2Code.GDPauseButtonObjects1.length = 0;
gdjs.Level2Code.GDPauseButtonObjects2.length = 0;
gdjs.Level2Code.GDPauseButtonObjects3.length = 0;
gdjs.Level2Code.GDPauseButtonObjects4.length = 0;
gdjs.Level2Code.GDPauseButtonObjects5.length = 0;
gdjs.Level2Code.GDPauseButtonObjects6.length = 0;
gdjs.Level2Code.GDRestartButtonObjects1.length = 0;
gdjs.Level2Code.GDRestartButtonObjects2.length = 0;
gdjs.Level2Code.GDRestartButtonObjects3.length = 0;
gdjs.Level2Code.GDRestartButtonObjects4.length = 0;
gdjs.Level2Code.GDRestartButtonObjects5.length = 0;
gdjs.Level2Code.GDRestartButtonObjects6.length = 0;
gdjs.Level2Code.GDResumeButtonObjects1.length = 0;
gdjs.Level2Code.GDResumeButtonObjects2.length = 0;
gdjs.Level2Code.GDResumeButtonObjects3.length = 0;
gdjs.Level2Code.GDResumeButtonObjects4.length = 0;
gdjs.Level2Code.GDResumeButtonObjects5.length = 0;
gdjs.Level2Code.GDResumeButtonObjects6.length = 0;
gdjs.Level2Code.GDPausedTitleObjects1.length = 0;
gdjs.Level2Code.GDPausedTitleObjects2.length = 0;
gdjs.Level2Code.GDPausedTitleObjects3.length = 0;
gdjs.Level2Code.GDPausedTitleObjects4.length = 0;
gdjs.Level2Code.GDPausedTitleObjects5.length = 0;
gdjs.Level2Code.GDPausedTitleObjects6.length = 0;
gdjs.Level2Code.GDTutorialButtonObjects1.length = 0;
gdjs.Level2Code.GDTutorialButtonObjects2.length = 0;
gdjs.Level2Code.GDTutorialButtonObjects3.length = 0;
gdjs.Level2Code.GDTutorialButtonObjects4.length = 0;
gdjs.Level2Code.GDTutorialButtonObjects5.length = 0;
gdjs.Level2Code.GDTutorialButtonObjects6.length = 0;
gdjs.Level2Code.GDTutorialBackButtonObjects1.length = 0;
gdjs.Level2Code.GDTutorialBackButtonObjects2.length = 0;
gdjs.Level2Code.GDTutorialBackButtonObjects3.length = 0;
gdjs.Level2Code.GDTutorialBackButtonObjects4.length = 0;
gdjs.Level2Code.GDTutorialBackButtonObjects5.length = 0;
gdjs.Level2Code.GDTutorialBackButtonObjects6.length = 0;
gdjs.Level2Code.GDTutorialTitleObjects1.length = 0;
gdjs.Level2Code.GDTutorialTitleObjects2.length = 0;
gdjs.Level2Code.GDTutorialTitleObjects3.length = 0;
gdjs.Level2Code.GDTutorialTitleObjects4.length = 0;
gdjs.Level2Code.GDTutorialTitleObjects5.length = 0;
gdjs.Level2Code.GDTutorialTitleObjects6.length = 0;
gdjs.Level2Code.GDTutorialTextObjects1.length = 0;
gdjs.Level2Code.GDTutorialTextObjects2.length = 0;
gdjs.Level2Code.GDTutorialTextObjects3.length = 0;
gdjs.Level2Code.GDTutorialTextObjects4.length = 0;
gdjs.Level2Code.GDTutorialTextObjects5.length = 0;
gdjs.Level2Code.GDTutorialTextObjects6.length = 0;
gdjs.Level2Code.GDTutorialPanelObjects1.length = 0;
gdjs.Level2Code.GDTutorialPanelObjects2.length = 0;
gdjs.Level2Code.GDTutorialPanelObjects3.length = 0;
gdjs.Level2Code.GDTutorialPanelObjects4.length = 0;
gdjs.Level2Code.GDTutorialPanelObjects5.length = 0;
gdjs.Level2Code.GDTutorialPanelObjects6.length = 0;
gdjs.Level2Code.GDLogoObjects1.length = 0;
gdjs.Level2Code.GDLogoObjects2.length = 0;
gdjs.Level2Code.GDLogoObjects3.length = 0;
gdjs.Level2Code.GDLogoObjects4.length = 0;
gdjs.Level2Code.GDLogoObjects5.length = 0;
gdjs.Level2Code.GDLogoObjects6.length = 0;
gdjs.Level2Code.GDTextOnlyLogoObjects1.length = 0;
gdjs.Level2Code.GDTextOnlyLogoObjects2.length = 0;
gdjs.Level2Code.GDTextOnlyLogoObjects3.length = 0;
gdjs.Level2Code.GDTextOnlyLogoObjects4.length = 0;
gdjs.Level2Code.GDTextOnlyLogoObjects5.length = 0;
gdjs.Level2Code.GDTextOnlyLogoObjects6.length = 0;


return;

}

gdjs['Level2Code'] = gdjs.Level2Code;
