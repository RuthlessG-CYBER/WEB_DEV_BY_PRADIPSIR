import Weatherskeleton from "../components/loading-skeleton";
import { AlertDescription, AlertTitle } from "../components/ui/alert";
import { Button } from "../components/ui/button";
import { Alert } from "../components/ui/alert";
import { useGeolocation } from "hooks/use-geolocation";
import { AlertTriangle, RefreshCcw } from "lucide-react"
import { MapPin } from "lucide-react"



const WeatherDashborad = () => {
  const {
    coordinates,
    error: locationError,
    isLoading: locationLoading,
    getLocation,
  } = useGeolocation();

  console.log(coordinates);

  const handleRefresh = () => {
    getLocation();

    if (coordinates) {
      // reload weather data
    }
  };
  if (locationLoading) {
    return <Weatherskeleton />;
  }

  if (locationError) {
    return (
      <Alert variant="destructive">
        <AlertTriangle className="h-4 w-4"/>
          <AlertTitle> locationError</AlertTitle>
          <AlertDescription className="flex flex-col gap-4">
            <p>{locationError}</p>
            <Button variant="outline" onClick={getLocation} className="w-full">
              <MapPin className="mr-2 h-4 w-4" />
              Enable Location
            </Button>

          </AlertDescription>
      </Alert>
    );
  }
  if (!coordinates) {
    return (
      <Alert>
        <MapPin className="h-4 w-4" />
        <AlertTitle>Location Required</AlertTitle>
        <AlertDescription className="flex flex-col gap-4">
          <p>Please enable location asecss to see your location weather</p>
          <Button variant={"outline"} onClick={getLocation} className="w-fit">
            <MapPin className="mr-2 h-4 w-4" />
            Enable Location
          </Button>
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-4">
      {/* Favorte class */}
      <div className="flex items-center justify-between ">
        <h1 className="text-4xl font-bold tracking-tight">My Location</h1>
        <Button
          variant={"outline"}
          size={"icon"}
          onClick={handleRefresh}
        >
          <RefreshCcw className="h-4 w-4" />
        </Button>

      </div>
    </div>
  );
};

export default WeatherDashborad