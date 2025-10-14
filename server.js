//Semdon Azandegbe
//This is a server file. For github repository.

	const express = require("express");
	const axios = require("axios");
	
	const app = express();
	const PORT = 3000;

	app.get("/user/:username", async(req, res) => {
		const {username} = req.params;
		try{
			const userResponse = await axios.get(`https://api.github.com/users/${username}`);
			const reposResponse = await axios.get(`https://api.github.com/users/${username}/repos`);
			res.json({
				user: userResponse.data,
				repos: reposResponse.data,

			});
		}catch(error){
			res.status(404).json({error: "User not found"});
		}
	});

	app.listen(PORT, () => {
		console.log(`Server running on https://localhost:${PORT}`);
	});
