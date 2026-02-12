import AchievementsView from "@/components/AchievementsView";

export const metadata = {
  title: "Achievements — AI Academy",
};

export default function AchievementsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Your Achievements</h1>
      <AchievementsView />
    </div>
  );
}
