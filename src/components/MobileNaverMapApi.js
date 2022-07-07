import React from "react";
import { RenderAfterNavermapsLoaded, NaverMap, Marker } from "react-naver-maps";

export const MobileNaverAPIMap = (props) => {

	const navermaps = window.naver.maps;

  return (
		<NaverMap 
      id={"mobile_map"}
      style={{
        width: '100%',
        height: '43vw',
      }}
      defaultCenter={new navermaps.LatLng(37.475426, 126.961626)}
      defaultZoom={16}
    >
      <Marker 
        position={new navermaps.LatLng(37.475426, 126.961626)}
				// icon={<img src={require('../assets/room-space-03.png')} alt="room"/>}
      />
    </NaverMap>
    // <RenderAfterNavermapsLoaded clientId={"ty08pkwidx"}>
    //   <NaverMap
    //     id={"map"}
    //     mapDivId={"react-naver-map"} 
    //     style= {{
		// 			width: "100%",
		// 			height: '428px'
		// 		}}
    //     defaultCenter={new navermaps.LatLng(37.475426, 126.961626)}
    //     defaultZoom={18}				
    //   />
		// 	<Marker 
    //     position={new navermaps.LatLng(37.475426, 126.961626)}        
    //   />
			
    // </RenderAfterNavermapsLoaded>
  );
};

<RenderAfterNavermapsLoaded
  clientId={"ty08pkwidx"}
>
  <MobileNaverAPIMap />
</RenderAfterNavermapsLoaded>

export default MobileNaverAPIMap;