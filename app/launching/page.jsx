import LaunchingCountdown from "@/components/custom/client-component/launching-countdown";

export const generateMetadata = () => {
  return {
    title: "Peluncuran | DPRK WAROPEN",
    description: "Hitungan mundur peluncuran website resmi DPRK Waropen",
  };
};

const LaunchingPage = () => {
  return <LaunchingCountdown />;
};

export default LaunchingPage;
