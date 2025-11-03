"use client";

import { v4 as uuidv4 } from "uuid";

export default function OrganizerPage() {
  const startMeeting = () => {
    const roomName = `meeting-${uuidv4()}`;
    window.open(`/meet/${roomName}?host=true`, "_blank");
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-6">Organizer Dashboard</h1>
      <p className="text-gray-600 mb-4 text-center">
        Click below to start a new Jitsi meeting and invite participants by email.
      </p>
      <button
        onClick={startMeeting}
        className="px-6 py-3 bg-blue-600 text-white text-lg rounded-lg shadow-md hover:bg-blue-700 transition"
      >
        Start New Meeting
      </button>
    </div>
  );
}
