"use client";

import React, { useContext, useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
  Legend,
} from "recharts";

import { BooksContext } from "@/context/BooksContext";

const READ_COLOR = "#0088FE";
const WISHLIST_COLOR = "#FF8042";

// Custom Triangle Shape
interface TriangleBarProps {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  fill?: string;
  isActive?: boolean;
}

const TriangleBar = ({
  x = 0,
  y = 0,
  width = 0,
  height = 0,
  fill = "#0088FE",
  isActive = false,
}: TriangleBarProps) => {
  if (width <= 0 || height <= 0) return null;

  const path = `M${x},${y + height}
    C${x + width / 3},${y + height}
    ${x + width / 2},${y + height / 3}
    ${x + width / 2},${y}
    C${x + width / 2},${y + height / 3}
    ${x + (2 * width) / 3},${y + height}
    ${x + width},${y + height} Z`;

  return (
    <path
      d={path}
      fill={fill}
      stroke={isActive ? "#ffffff" : fill}
      strokeWidth={isActive ? 2 : 0}
      className="transition-opacity duration-200"
    />
  );
};

// Custom Label
interface CustomLabelProps {
  x?: number;
  y?: number;
  width?: number;
  value?: number;
  fill?: string;
}

const CustomLabel = ({
  x = 0,
  y = 0,
  width = 0,
  value,
  fill = "#ffffff",
}: CustomLabelProps) => {
  if (value === undefined || value === null || value <= 0) return null;

  return (
    <text
      x={x + width / 2}
      y={y - 8}
      fill={fill}
      textAnchor="middle"
      fontSize={11}
      fontWeight={600}
    >
      {value}
    </text>
  );
};

const ReadBooksPage = () => {
  const { readBooks, wishList } = useContext(BooksContext);

  // Read & Wishlist map
  const chartData = useMemo(() => {
    const readMap = new Map(readBooks.map((b) => [b.bookId, b]));
    const wishMap = new Map(wishList.map((b) => [b.bookId, b]));

    const allIds = Array.from(
      new Set([...readMap.keys(), ...wishMap.keys()])
    );

    return allIds.map((id) => {
      const readBook = readMap.get(id);
      const wishBook = wishMap.get(id);
      const book = readBook ?? wishBook!;

      return {
        bookId: id,
        name: book.bookName,
        readPages: readBook ? readBook.totalPages : 0,
        wishlistPages: wishBook ? wishBook.totalPages : 0,
      };
    });
  }, [readBooks, wishList]);

  return (
    <div className="container mx-auto px-4 my-5 pt-28 mt-18">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Books Statistics</h1>
        <p className="text-base-content/60 mt-2">
          Visualize your reading progress and wishlist.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        <div className="bg-base-100 border border-base-300 shadow-md rounded-xl p-6">
          <h2 className="text-base-content/60">Read Books</h2>
          <p className="text-4xl font-bold text-primary mt-2">
            {readBooks.length}
          </p>
        </div>

        <div className="bg-base-100 border border-base-300 shadow-md rounded-xl p-6">
          <h2 className="text-base-content/60">Wishlist Books</h2>
          <p className="text-4xl font-bold text-secondary mt-2">
            {wishList.length}
          </p>
        </div>
      </div>

      {/* Custom Shape Grouped Bar Chart */}
      <div className="bg-base-100 border border-base-300 shadow-lg rounded-xl p-5">
        <h2 className="text-xl font-semibold mb-2">
          Custom Shape Bar Chart
        </h2>
        <p className="text-sm text-base-content/60 mb-6">
          Read Books vs Wishlist Books (Pages)
        </p>

        {chartData.length === 0 ? (
          <div className="h-[400px] flex items-center justify-center">
            <p className="text-base-content/60">No books found!</p>
          </div>
        ) : (
          <div className="w-full h-[460px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{
                  top: 35,
                  right: 20,
                  left: 5,
                  bottom: 70,
                }}
                barGap={6}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="currentColor"
                  opacity={0.15}
                />

                <XAxis
                  dataKey="name"
                  interval={0}
                  angle={-30}
                  textAnchor="end"
                  height={90}
                  tick={{ fill: "currentColor", fontSize: 12 }}
                  axisLine={{ stroke: "currentColor" }}
                />

                <YAxis
                  allowDecimals={false}
                  tick={{ fill: "currentColor", fontSize: 12 }}
                  axisLine={false}
                />

                <Tooltip
                  cursor={{ fill: "rgba(128,128,128,0.12)" }}
                  contentStyle={{
                    backgroundColor: "#1f2937",
                    border: "1px solid #374151",
                    borderRadius: "8px",
                    color: "#ffffff",
                  }}
                  formatter={(value, name) => [
                    `${value ?? 0} Pages`,
                    name === "readPages" ? "Read Books" : "Wishlist Books",
                  ]}
                />

                <Legend
                  verticalAlign="top"
                  formatter={(value) =>
                    value === "readPages" ? "Read Books" : "Wishlist Books"
                  }
                />

                <Bar
                  dataKey="readPages"
                  name="readPages"
                  fill={READ_COLOR}
                  shape={<TriangleBar />}
                  activeBar={<TriangleBar isActive />}
                  isAnimationActive={true}
                  animationDuration={900}
                >
                  <LabelList dataKey="readPages" content={<CustomLabel />} />
                </Bar>

                <Bar
                  dataKey="wishlistPages"
                  name="wishlistPages"
                  fill={WISHLIST_COLOR}
                  shape={<TriangleBar />}
                  activeBar={<TriangleBar isActive />}
                  isAnimationActive={true}
                  animationDuration={900}
                >
                  <LabelList
                    dataKey="wishlistPages"
                    content={<CustomLabel />}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReadBooksPage;
