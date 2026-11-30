import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
const CustomTooltip = ({
  active,
  payload,
  label
}) => {
  if (active && payload && payload.length) {
    return <div className="bg-zinc-950/90 border border-green-500/50 p-3 rounded ">
        <p className="text-zinc-400 text-xs mb-1">{label}</p>
        <p className="text-green-400 font-bold text-sm">
          Submissions: {payload[0].value}
        </p>
      </div>;
  }
  return null;
};
const ActivityGraph = ({
  data
}) => {
  const chartData = data && data.length > 0 ? data : [{
    date: "No Data",
    count: 0
  }];
  return <div className="w-full h-64 sm:h-80 bg-zinc-950/40 border border-zinc-800 rounded-xl p-4 ">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-zinc-400 font-semibold text-sm uppercase tracking-wider">
          Battle Frequency
        </h3>
        <span className="text-xs text-zinc-500">Last 30 Days</span>
      </div>
      
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <defs>
            
            <linearGradient id="colorActivity" x1="0" y1="0" x2="0" y2="1">
              
              <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
            </linearGradient>
          </defs>
          
          <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
          
          <XAxis dataKey="date" stroke="#666" fontSize={10} tickLine={false} axisLine={false} minTickGap={30} />
          <YAxis stroke="#666" fontSize={10} tickLine={false} axisLine={false} allowDecimals={false} />
          
          <Tooltip content={<CustomTooltip />} />
          
          <Area type="monotone" dataKey="count" stroke="#22c55e" strokeWidth={3} fillOpacity={1} fill="url(#colorActivity)" animationDuration={1500} />
        </AreaChart>
      </ResponsiveContainer>
    </div>;
};
export default ActivityGraph;
