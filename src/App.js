import React, { useState } from "react";
import {
  Search,
  BookOpen,
  Youtube,
  Globe,
  ExternalLink,
  Award,
  TrendingUp,
  Star,
  Clock,
  Users,
  CheckCircle,
} from "lucide-react";

export default function EducationalSearchApp() {
  const [searchQuery, setSearchQuery] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("all");

  const popularTopics = [
    { name: "برمجة", icon: "💻", color: "bg-blue-500" },
    { name: "تصميم", icon: "🎨", color: "bg-purple-500" },
    { name: "تسويق", icon: "📱", color: "bg-green-500" },
    { name: "لغات", icon: "🌍", color: "bg-yellow-500" },
  ];

  const educationalPlatforms = [
    {
      name: "Coursera",
      url: "https://www.coursera.org/search?query=",
      icon: "🎓",
      desc: "كورسات من جامعات عالمية",
      color: "from-blue-500 to-blue-600",
    },
    {
      name: "Udemy",
      url: "https://www.udemy.com/courses/search/?q=",
      icon: "📚",
      desc: "آلاف الكورسات العملية",
      color: "from-purple-500 to-purple-600",
    },
    {
      name: "edX",
      url: "https://www.edx.org/search?q=",
      icon: "🏛️",
      desc: "تعليم أكاديمي معتمد",
      color: "from-red-500 to-red-600",
    },
    {
      name: "Khan Academy",
      url: "https://www.khanacademy.org/search?page_search_query=",
      icon: "🌟",
      desc: "تعليم مجاني للجميع",
      color: "from-green-500 to-green-600",
    },
    {
      name: "LinkedIn Learning",
      url: "https://www.linkedin.com/learning/search?keywords=",
      icon: "💼",
      desc: "مهارات مهنية متقدمة",
      color: "from-blue-600 to-indigo-600",
    },
    {
      name: "Skillshare",
      url: "https://www.skillshare.com/search?query=",
      icon: "✨",
      desc: "إبداع وتصميم",
      color: "from-teal-500 to-teal-600",
    },
    {
      name: "FutureLearn",
      url: "https://www.futurelearn.com/search?q=",
      icon: "🚀",
      desc: "دورات قصيرة ومكثفة",
      color: "from-pink-500 to-pink-600",
    },
    {
      name: "Pluralsight",
      url: "https://www.pluralsight.com/search?q=",
      icon: "⚡",
      desc: "تقنية واحترافية",
      color: "from-orange-500 to-orange-600",
    },
  ];

  const youtubeChannels = [
    {
      name: "بحث YouTube",
      url: "https://www.youtube.com/results?search_query=",
      subscribers: "عام",
      specialty: "جميع المجالات",
    },
    {
      name: "YouTube Learning",
      url: "https://www.youtube.com/results?search_query=",
      subscribers: "مختارة",
      specialty: "كورسات تعليمية",
    },
    {
      name: "TED Talks",
      url: "https://www.youtube.com/results?search_query=TED+",
      subscribers: "20M+",
      specialty: "محاضرات ملهمة",
    },
    {
      name: "CrashCourse",
      url: "https://www.youtube.com/results?search_query=crash+course+",
      subscribers: "15M+",
      specialty: "دروس سريعة",
    },
  ];

  const additionalResources = [
    {
      name: "Medium",
      url: "https://medium.com/search?q=",
      icon: "📝",
      desc: "مقالات تعليمية متعمقة",
    },
    {
      name: "Reddit",
      url: "https://www.reddit.com/search/?q=",
      icon: "💬",
      desc: "مجتمعات تعليمية",
    },
    {
      name: "GitHub",
      url: "https://github.com/search?q=",
      icon: "💾",
      desc: "مشاريع ومصادر برمجية",
    },
    {
      name: "Stack Overflow",
      url: "https://stackoverflow.com/search?q=",
      icon: "🔧",
      desc: "حلول برمجية",
    },
  ];

  const handleSearch = () => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    setTimeout(() => {
      setResults({
        query: searchQuery,
        platforms: educationalPlatforms.map((platform) => ({
          ...platform,
          searchUrl: platform.url + encodeURIComponent(searchQuery),
        })),
        youtube: youtubeChannels.map((channel) => ({
          ...channel,
          searchUrl:
            channel.url + encodeURIComponent(searchQuery + " tutorial course"),
        })),
        resources: additionalResources.map((resource) => ({
          ...resource,
          searchUrl: resource.url + encodeURIComponent(searchQuery),
        })),
      });
      setLoading(false);
    }, 800);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  const handleTopicClick = (topic) => {
    setSearchQuery(topic);
    setTimeout(() => {
      const btn = document.querySelector('button[type="button"]');
      if (btn) btn.click();
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-2xl">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <BookOpen className="w-10 h-10" />
            <h1 className="text-4xl font-bold">منصة التعلم الذكية</h1>
          </div>
          <p className="text-center text-indigo-100 text-lg">
            اكتشف أفضل المصادر التعليمية من جميع أنحاء الإنترنت
          </p>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Search Section */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-white rounded-2xl shadow-2xl p-8 border border-indigo-100">
            <div className="flex flex-col gap-4">
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="ابحث عن أي مجال تريد تعلمه... (برمجة، تصميم، لغات، تسويق...)"
                    className="w-full pr-12 pl-6 py-4 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none text-lg transition-all"
                    dir="rtl"
                  />
                </div>
                <button
                  onClick={handleSearch}
                  disabled={loading}
                  className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all font-bold shadow-lg hover:shadow-xl disabled:opacity-50 flex items-center gap-2"
                >
                  {loading ? "⏳" : "🔍"} بحث
                </button>
              </div>

              {/* Popular Topics */}
              <div className="flex flex-wrap gap-2 justify-center pt-4">
                <span className="text-sm text-gray-600 self-center ml-2">
                  مواضيع شائعة:
                </span>
                {popularTopics.map((topic, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleTopicClick(topic.name)}
                    className={`${topic.color} text-white px-4 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-all shadow-md hover:shadow-lg flex items-center gap-1`}
                  >
                    <span>{topic.icon}</span>
                    <span>{topic.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Stats Bar */}
          {!results && (
            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-6 shadow-lg text-center border border-blue-100">
                <Award className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                <div className="text-3xl font-bold text-blue-600">8+</div>
                <div className="text-sm text-gray-600">منصات تعليمية</div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-lg text-center border border-purple-100">
                <TrendingUp className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                <div className="text-3xl font-bold text-purple-600">1000+</div>
                <div className="text-sm text-gray-600">كورس متاح</div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-lg text-center border border-green-100">
                <Users className="w-8 h-8 mx-auto mb-2 text-green-600" />
                <div className="text-3xl font-bold text-green-600">ملايين</div>
                <div className="text-sm text-gray-600">متعلم نشط</div>
              </div>
            </div>
          )}
        </div>

        {/* Results Section */}
        {results && (
          <div className="max-w-7xl mx-auto">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                نتائج البحث عن:{" "}
                <span className="text-indigo-600">{results.query}</span>
              </h2>
              <p className="text-gray-600">
                وجدنا لك أفضل المصادر التعليمية المتاحة
              </p>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-6 flex-wrap justify-center">
              {[
                {
                  id: "all",
                  label: "الكل",
                  icon: <Globe className="w-4 h-4" />,
                },
                {
                  id: "platforms",
                  label: "منصات تعليمية",
                  icon: <BookOpen className="w-4 h-4" />,
                },
                {
                  id: "youtube",
                  label: "يوتيوب",
                  icon: <Youtube className="w-4 h-4" />,
                },
                {
                  id: "resources",
                  label: "مصادر إضافية",
                  icon: <Star className="w-4 h-4" />,
                },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
                    activeTab === tab.id
                      ? "bg-indigo-600 text-white shadow-lg"
                      : "bg-white text-gray-700 hover:bg-gray-50 shadow"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Educational Platforms */}
            {(activeTab === "all" || activeTab === "platforms") && (
              <div className="mb-12">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <BookOpen className="w-7 h-7 text-indigo-600" />
                  المنصات التعليمية العالمية
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {results.platforms.map((platform, idx) => (
                    <a
                      key={idx}
                      href={platform.searchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-indigo-300 transform hover:-translate-y-1"
                    >
                      <div
                        className={`bg-gradient-to-br ${platform.color} p-6 text-center`}
                      >
                        <div className="text-5xl mb-3">{platform.icon}</div>
                        <h4 className="text-xl font-bold text-white mb-1">
                          {platform.name}
                        </h4>
                      </div>
                      <div className="p-5">
                        <p className="text-gray-600 text-sm mb-4 text-center">
                          {platform.desc}
                        </p>
                        <div className="flex items-center justify-center gap-2 text-indigo-600 font-medium group-hover:gap-3 transition-all">
                          <span>استكشف الكورسات</span>
                          <ExternalLink className="w-4 h-4" />
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* YouTube Section */}
            {(activeTab === "all" || activeTab === "youtube") && (
              <div className="mb-12">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <Youtube className="w-7 h-7 text-red-600" />
                  كورسات يوتيوب المجانية
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {results.youtube.map((channel, idx) => (
                    <a
                      key={idx}
                      href={channel.searchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 border border-red-100 hover:border-red-300 transform hover:-translate-y-1"
                    >
                      <div className="flex items-start gap-4">
                        <div className="bg-red-600 text-white p-4 rounded-xl text-3xl">
                          <Youtube className="w-8 h-8" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xl font-bold text-gray-800 mb-2">
                            {channel.name}
                          </h4>
                          <div className="flex gap-4 text-sm text-gray-600 mb-3">
                            <span className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              {channel.subscribers}
                            </span>
                            <span className="flex items-center gap-1">
                              <CheckCircle className="w-4 h-4" />
                              {channel.specialty}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-red-600 font-medium group-hover:gap-3 transition-all">
                            <span>شاهد الفيديوهات</span>
                            <ExternalLink className="w-4 h-4" />
                          </div>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Additional Resources */}
            {(activeTab === "all" || activeTab === "resources") && (
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <Star className="w-7 h-7 text-yellow-600" />
                  مصادر تعليمية إضافية
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {results.resources.map((resource, idx) => (
                    <a
                      key={idx}
                      href={resource.searchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 border border-gray-100 hover:border-yellow-300 transform hover:-translate-y-1"
                    >
                      <div className="text-4xl mb-4 text-center">
                        {resource.icon}
                      </div>
                      <h4 className="text-lg font-bold text-gray-800 mb-2 text-center">
                        {resource.name}
                      </h4>
                      <p className="text-gray-600 text-sm mb-4 text-center">
                        {resource.desc}
                      </p>
                      <div className="flex items-center justify-center gap-2 text-yellow-600 font-medium group-hover:gap-3 transition-all">
                        <span>استكشف</span>
                        <ExternalLink className="w-4 h-4" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-20">
        <div className="container mx-auto px-4 text-center">
          <BookOpen className="w-10 h-10 mx-auto mb-4 text-indigo-400" />
          <p className="text-lg mb-2">
            منصة التعلم الذكية - بوابتك لعالم المعرفة
          </p>
          <p className="text-gray-400 text-sm">
            ابدأ رحلتك التعليمية اليوم واكتشف آلاف الكورسات المجانية والمدفوعة
          </p>
        </div>
      </footer>
    </div>
  );
}
