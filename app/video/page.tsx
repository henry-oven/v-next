import HLSPlayer from "../components/HLSPlayer";

export default function VideoPage() {
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Video Streaming</h1>
        <div className="bg-black rounded-lg overflow-hidden">
          <HLSPlayer />
        </div>
      </div>
    </div>
  );
}
