export default {
	baseURL: this.baseURLProd,
	baseURLStage: 'https://test-api.aticastays.com',
	baseURLProd: 'https://api.aticastays.com',
	baseURLLocal: 'https://4940-103-124-140-139.ngrok-free.app',
	xTokenStage: '2c9331fd-14d0-4ace-a848-5297e3d46851',
	xTokenProd: '1a5283ea-14fa-4222-b6db-04149aec9681',
	xToken: this.xTokenProd,
	
	extractChannels(response) {
  // Check if response has the expected structure
  if (
    !response || 
    !response.info || 
    !response.info.channels ||
    typeof response.info.channels !== 'object'
  ) {
    throw new Error('Invalid response format');
  }
  
  const channels = response.info.channels;
		const occupancy = response.info.occupancyThreshold
  
  // Convert channels object to array of key-value pairs
  const channelList = Object.entries(channels).map(([channelName, status]) => {
    return {
      channelName: channelName,
      status: status,
			occupancyThreshold:occupancy// Handle empty string case
    };
  });
  
  return channelList;
	},
	
	onUpdate(value){
		let emailList = this.getChannelEmails(value)
		if(emailList.length==0){
			showAlert("Please add emails for the channel!", "error")
			
		}else{
			updateChannelStatus.run().then(()=>{
				getByPropertyId.run()
			})
		}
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
}