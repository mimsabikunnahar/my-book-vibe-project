import React, { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function ConeStyleChart() {
  const [bookData, setBookData] = useState([]);

  useEffect(() => {
    fetch('/booksData.json')
      .then(res => res.json())
      .then(data => setBookData(data));
  }, []);

  return (
    <ResponsiveContainer width="100%" height={400}>
      <AreaChart data={bookData}>
        <XAxis dataKey="bookName" />
        <YAxis />
        <Tooltip />
        <Area
          type="monotone"
          dataKey="totalPages"
          stroke="#8884d8"
          fill="url(#colorCone)"
        />
        <defs>
          <linearGradient id="colorCone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
          </linearGradient>
        </defs>
      </AreaChart>
    </ResponsiveContainer>
  );
}
