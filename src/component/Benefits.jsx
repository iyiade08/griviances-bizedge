import BenefitCard from "../Features/BenefitFeatures/BenefitCard";
import MyTeam from "../Features/BenefitFeatures/MyTeam";

const Benefits = () => {
  return (
    <div className="flex gap-4">
      <BenefitCard />
      <MyTeam />
    </div>
  );
};

export default Benefits;
