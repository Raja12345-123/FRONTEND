//Assets
import PartImage1 from "@/assets/images/parts_bulletins_1.png";
import PartImage2 from "@/assets/images/parts_bulletins_2.png";
import PartImage3 from "@/assets/images/parts_bulletins_3.png";
import PartImage4 from "@/assets/images/parts_bulletins_4.png";
import PartImage5 from "@/assets/images/parts_bulletins_5.png";
import PartImage6 from "@/assets/images/ai_2.png";

//UI components
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";

// Types
interface Article {
  id: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  image: string;
}

// Data
const articles: Article[] = [
  {
    id: "1",
    title: "Current Truck Engine Updates",
    description: "Recent updates in the truck engine evolution.",
    category: "Engine",
    readTime: "5 Min Read",
    image: PartImage1,
  },
  {
    id: "2",
    title: "Brake System - An Overview",
    description: "The truck applies the most efficient braking systems.",
    category: "Brake",
    readTime: "5 Min Read",
    image: PartImage2,
  },
  {
    id: "3",
    title: "Internal Combustion in Engine",
    description: "The entire state of truck engine combustion explained.",
    category: "Engine",
    readTime: "5 Min Read",
    image: PartImage3,
  },
  {
    id: "4",
    title: "Truck Wheel Technology",
    description: "Modern truck wheels are increasingly more efficient.",
    category: "Wheel",
    readTime: "5 Min Read",
    image: PartImage4,
  },
  {
    id: "5",
    title: "Truck Innovation and Tradition",
    description: "The trucking industry has witnessed a transformation.",
    category: "Engine",
    readTime: "5 Min Read",
    image: PartImage5,
  },
  {
    id: "6",
    title: "How Does a Truck Engine Work?",
    description: "The process begins when the intake valve opens...",
    category: "Engine",
    readTime: "5 Min Read",
    image: PartImage6,
  },
];

const categoryColors: Record<string, string> = {
  Engine: "bg-green-100 text-green-600",
  Brake: "bg-yellow-100 text-yellow-700",
  Wheel: "bg-purple-100 text-purple-600",
  General: "bg-orange-100 text-orange-600",
};

const News = () => {
  const [sortBy, setSortBy] = useState("popular");

  const handleArticleClick = (article: Article) => {
    console.log("Article clicked:", article.title);
    // Add navigation logic here if needed
  };

  return (
    <div className="space-y-6">
      {/* Sorting dropdown */}
      <div className="flex justify-between items-center">
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-[180px] sm:w-[99%] !text-primary border-primary">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="popular">Most Popular</SelectItem>
            <SelectItem value="latest">Latest</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Articles grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-4">
        {articles.map((article) => (
          <div
            key={article.id}
            className="border rounded-lg cursor-pointer overflow-hidden hover:shadow-lg transition-all duration-200 hover:scale-[1.02]"
            onClick={() => handleArticleClick(article)}
            tabIndex={0}
            role="button"
            aria-label={`Read article: ${article.title}`}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleArticleClick(article);
              }
            }}
          >
            {/* Article image */}
            {article.image && (
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-44 md:h-34 object-cover"
                loading="lazy"
              />
            )}

            <div className="p-4">
              {/* Title */}
              <h3 className="text-md font-semibold mb-2 line-clamp-2">
                {article.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                {article.description}
              </p>

              {/* Category & read time */}
              <div className="flex items-center justify-between text-xs">
                <span
                  className={`px-2 py-1 rounded-full text-[11px] font-medium ${
                    categoryColors[article.category] ||
                    "bg-gray-100 text-gray-600"
                  }`}
                >
                  {article.category}
                </span>
                <span className="flex items-center text-gray-400 gap-1">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      d="M8 7V3m8 4V3M5 11h14M5 19h14M5 15h14"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {article.readTime}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default News;
