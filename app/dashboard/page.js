"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import QuestionnaireForm from "@/components/questionnaire-form";

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [profileData, setProfileData] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      const res = await fetch("/api/user");
      if (res.ok) {
        const data = await res.json();
        setUser(data);
      } else {
        router.push("/login");
      }
    };
    fetchUser();
  }, [router]);

  useEffect(() => {
    if (user) {
      fetch("/api/profile")
        .then((res) => res.json())
        .then(setProfileData);
    }
  }, [user]);

  if (!user) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold">Dashboard</h2>
      <QuestionnaireForm initialData={profileData} />
    </div>
  );
}