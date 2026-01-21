'use client';

interface AnalysisData {
  crop: string;
  disease: string;
  diseaseDescription: string;
  severity: string;
  fertilizerRecommendations: string[];
  treatment: string;
}

interface AnalysisResultsProps {
  analysis: AnalysisData;
}

export default function AnalysisResults({ analysis }: AnalysisResultsProps) {
  const getSeverityColor = (severity: string) => {
    const severityLower = severity.toLowerCase();
    if (severityLower.includes('severe')) {
      return 'bg-red-100 text-red-800 border-red-300';
    } else if (severityLower.includes('moderate')) {
      return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    } else if (severityLower.includes('mild')) {
      return 'bg-blue-100 text-blue-800 border-blue-300';
    } else {
      return 'bg-green-100 text-green-800 border-green-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Crop and Disease Info */}
      <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-6 md:p-8 border border-green-200/50 animate-scale-in">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-green-100 rounded-2xl p-6 border-2 border-green-200 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
            <h3 className="text-sm font-semibold text-green-700 uppercase mb-3 tracking-wide">
              🌾 Detected Crop
            </h3>
            <p className="text-3xl font-bold bg-gradient-to-r from-green-700 to-emerald-700 bg-clip-text text-transparent">{analysis.crop}</p>
          </div>

          <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 rounded-2xl p-6 border-2 border-amber-200 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
            <h3 className="text-sm font-semibold text-amber-700 uppercase mb-3 tracking-wide">
              🔍 Disease Status
            </h3>
            <p className="text-3xl font-bold text-amber-800 mb-3">{analysis.disease}</p>
            <span
              className={`inline-block px-4 py-2 rounded-full text-xs font-semibold border shadow-sm ${getSeverityColor(
                analysis.severity
              )}`}
            >
              {analysis.severity.toUpperCase()}
            </span>
          </div>
        </div>
      </div>

      {/* Disease Description */}
      {analysis.diseaseDescription && analysis.disease !== 'healthy' && (
        <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-6 md:p-8 border border-green-200/50 animate-fade-in-up">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center bg-gradient-to-r from-green-700 to-emerald-700 bg-clip-text text-transparent">
            <span className="mr-3 text-4xl">🔍</span>
            Disease Description
          </h2>
          <p className="text-gray-700 leading-relaxed text-lg bg-green-50/50 rounded-xl p-6 border border-green-100">{analysis.diseaseDescription}</p>
        </div>
      )}

      {/* Treatment */}
      {analysis.treatment && (
        <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-6 md:p-8 border border-green-200/50 animate-fade-in-up">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center bg-gradient-to-r from-green-700 to-emerald-700 bg-clip-text text-transparent">
            <span className="mr-3 text-4xl">💊</span>
            Treatment & Care Instructions
          </h2>
          <p className="text-gray-700 leading-relaxed whitespace-pre-line text-lg bg-green-50/50 rounded-xl p-6 border border-green-100">
            {analysis.treatment}
          </p>
        </div>
      )}

      {/* Fertilizer Recommendations */}
      {analysis.fertilizerRecommendations && analysis.fertilizerRecommendations.length > 0 && (
        <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-6 md:p-8 border border-green-200/50 animate-fade-in-up">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center bg-gradient-to-r from-green-700 to-emerald-700 bg-clip-text text-transparent">
            <span className="mr-3 text-4xl">🌱</span>
            Recommended Fertilizers
          </h2>
          <ul className="space-y-4">
            {analysis.fertilizerRecommendations.map((fertilizer, index) => (
              <li
                key={index}
                className="flex items-start p-6 bg-gradient-to-r from-green-50 via-emerald-50 to-green-100 rounded-2xl border-l-4 border-green-500 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] hover:-translate-y-1"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-600 text-white rounded-xl flex items-center justify-center font-bold mr-4 mt-0.5 text-lg shadow-lg transform hover:rotate-12 transition-transform duration-300">
                  {index + 1}
                </span>
                <p className="text-gray-800 flex-1 text-lg leading-relaxed pt-1">{fertilizer}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
