import React, { useState } from "react";
import "./App.css";

function App() {
  const jobs = [
    {
      id: 1,
      title: "React Developer",
      company: "TechSoft",
      location: "Chennai",
      type: "Full Time",
    },
    {
      id: 2,
      title: "UI/UX Designer",
      company: "Creative Hub",
      location: "Bangalore",
      type: "Part Time",
    },
    {
      id: 3,
      title: "Frontend Developer",
      company: "Infosys",
      location: "Hyderabad",
      type: "Internship",
    },
    {
      id: 4,
      title: "Backend Developer",
      company: "TCS",
      location: "Chennai",
      type: "Full Time",
    },
  ];

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All");
  const [jobType, setJobType] = useState("All");

  const filteredJobs = jobs.filter((job) => {
    return (
      job.title.toLowerCase().includes(search.toLowerCase()) &&
      (location === "All" || job.location === location) &&
      (jobType === "All" || job.type === jobType)
    );
  });
}
  return (
    <div className="container"></div>
  )
