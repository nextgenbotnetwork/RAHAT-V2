const path = require("path");
const fs = require("fs");

const devConfigPath = path.join(`${__dirname}/../config.dev.json`);
const devConfigCommandsPath = path.join(`${__dirname}/../configCommands.dev.json`);
const dirConfig = process.env.NODE_ENV === 'development' && fs.existsSync(devConfigPath) ? devConfigPath : path.join(`${__dirname}/../config.json`);
const dirConfigCommands = process.env.NODE_ENV === 'development' && fs.existsSync(devConfigCommandsPath) ? devConfigCommandsPath : path.join(`${__dirname}/../configCommands.json`);

global.GoatBot = {
	config: require(dirConfig),
	configCommands: require(dirConfigCommands)
};
global.utils = require("../utils.js");
global.client = {
	database: {
		creatingThreadData: [],
		creatingUserData: [],
		creatingDashBoardData: []
	}
};
global.db = {
	allThreadData: [],
	allUserData: [],
	globalData: []
};

module.exports = async function () {
	const controller = await require(path.join(__dirname, "..", "database/controller/index.js"))(null); // data is loaded here
	const { threadModel, userModel, dashBoardModel, globalModel, threadsData, usersData, dashBoardData, globalData } = controller;
	return {
		threadModel,
		userModel,
		dashBoardModel,
		globalModel,
		threadsData,
		usersData,
		dashBoardData,
		globalData
	};
};