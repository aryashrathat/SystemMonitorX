import React, { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

function Charts(){
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchMetrics = async () => {
      const resp = await fetch('/api/prometheus-query?query=' + encodeURIComponent('rate(http_requests_total[1m])'));
      const json = await resp.json();
      const values = json.data.result[0]?.values || [];
      setData(values.map(v => ({ time: new Date(v[0]*1000).toLocaleTimeString(), value: parseFloat(v[1]) })));
    };
    fetchMetrics();
    const id = setInterval(fetchMetrics, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <h4>Requests/sec (1m rate)</h4>
      <LineChart width={800} height={300} data={data}>
        <XAxis dataKey="time"/>
        <YAxis/>
        <Tooltip/>
        <CartesianGrid stroke="#eee" strokeDasharray="5 5"/>
        <Line type="monotone" dataKey="value" stroke="#8884d8" />
      </LineChart>
    </div>
  );
}
export default Charts;