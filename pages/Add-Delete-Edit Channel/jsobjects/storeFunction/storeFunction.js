export default {
	baseURL: this.baseURLProd,
	baseURLStage: 'https://test-api.aticastays.com',
	baseURLProd: 'https://api.aticastays.com',
	baseURLLocal: 'https://4940-103-124-140-139.ngrok-free.app',
	xTokenStage: '2c9331fd-14d0-4ace-a848-5297e3d46851',
	xTokenProd: '1a5283ea-14fa-4222-b6db-04149aec9681',
	xToken: this.xTokenProd,


	getChannels(){ 
		let channels =[]
		getAllChannels.data.info.forEach(x=>{
			let temp={
				"name":x.channelName,
				"code":x.channelName
			}
			channels.push(temp)
		})
		return channels;

	},

	getChannelEmails(value){
		let temp =[]
		getAllChannels.data.info.forEach(x=>{
			if(x.channelName==value){
				temp= x.channelEmailList;
			}
		})
		return temp;
	},
	
	getChannelPoc(value){
		let temp=""
		getAllChannels.data.info.forEach(x=>{
			if(x.channelName==value){
				temp= x.pocEmail;
			}
		})
		return temp;
	},



	transformToNameCodeList(jsonObject) {
		// Get all keys from the JSON object
		const keys = Object.keys(jsonObject);

		// Create an array of objects with the format { name: key, code: key }
		const result = keys.map(key => {
			return {
				name: key,
				code:key
			};
		});

		return result;
	},
	
	onChannelAdd(){
	},
	
	onChannelDelete(){
		getAllChannels.run()
		getAllPropertyChannels.run()
		closeModal(deleteChannelModal.name)
	},
	
	refresh(){
		getAllChannels.run()
	}

	
}