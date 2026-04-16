import { useState, useEffect } from "react";

function useFetchFromApi(apiUrl, timeout = 1000) {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);

    setTimeout(async () => {
      fetch(apiUrl)
        .then((response) => response.json())
        .then((result) => {
          setData(result);
        })
        .catch(() => {
          setData({
            ip: `70.60.50.40`,
            city: `Kaunas`,
            org: `Telia`,
            country_name: `Lithuania`,
            latitude: `54.949893`,
            longitude: `23.862394`,
          });
        })
        .finally(() => setIsLoading(false));
    }, timeout);
  }, [apiUrl]);

  return {
    data,
    isLoading,
  };
}

export default useFetchFromApi;
