import "./Home.css";
import { useState, useEffect } from "react";
import useFetch from "../../hooks/useFetch";
import { API_URL } from "../../utils/constants";
import LabelWithTitle from "../../Components/LabelWithTitle";
import MapContainer from "../../Components/MapContainer";

function Home() {
  const [ipDetails, setIpDetails] = useState(null);
  const [coordinates, setCoordinates] = useState({
    latitude: null,
    longitude: null,
  });
  const { data, isLoading } = useFetch(API_URL);

  useEffect(() => {
    console.log(data);
  }, [data]);

  useEffect(() => {
    if (data) {
      const { ip, city, org, country_name, latitude, longitude } = data;
      setCoordinates({ latitude, longitude });
      setIpDetails({ ip, city, org, country_name });
    }
    console.log("Data value is changed");
    console.log(data);
  }, [data]);

  return (
    <>
      <div className="page-container">
        <h1>ip address finder</h1>

        {isLoading && (
          <>
            <div className="loader"></div>
            <p className="loader-txt">Data is loading... </p>
          </>
        )}

        {!isLoading && data && (
          <div className="page-data">
            <div className="ip-data">
              <LabelWithTitle
                title="What is my ip adress?"
                body={ipDetails?.ip}
              />
              <LabelWithTitle
                title="Approximate location:"
                body={`${ipDetails?.city} , ${ipDetails?.country_name}`}
              />

              <LabelWithTitle title="Service provider:" body={ipDetails?.org} />
            </div>
            <div className="ip-map">
              {coordinates.latitude && coordinates.longitude && (
                <MapContainer
                  latitude={coordinates.latitude}
                  longitude={coordinates.longitude}
                />
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Home;
