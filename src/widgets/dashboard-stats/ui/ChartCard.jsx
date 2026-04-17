import { Card, CardContent, Typography, Box } from '@mui/material';
import { memo, useState, useCallback } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell
} from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658'];

const CustomTooltip = memo(({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <Box
        sx={{
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          border: '1px solid #ccc',
          borderRadius: 1,
          p: 1.5,
          boxShadow: 2
        }}
      >
        {label && (
          <Typography variant="body2" sx={{ fontWeight: 'bold', mb: 0.5 }}>
            {label}
          </Typography>
        )}
        {payload.map((entry, index) => (
          <Typography
            key={`item-${index}`}
            variant="body2"
            sx={{ color: entry.color }}
          >
            {entry.name}: {typeof entry.value === 'number' ? entry.value.toLocaleString() : entry.value}
          </Typography>
        ))}
      </Box>
    );
  }
  return null;
});

CustomTooltip.displayName = 'CustomTooltip';

const ChartCard = memo(({ 
  title, 
  type = 'bar', 
  data = [], 
  dataKey = 'value',
  xKey = 'name',
  yKey = 'value',
  nameKey = 'name',
  height = 300 
}) => {
  const [renderTime, setRenderTime] = useState(null);

  const renderChart = () => {

    switch (type) {
      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={xKey} />
              <YAxis />
              <Tooltip 
                content={<CustomTooltip />}
                animationDuration={50}
                isAnimationActive={false}
              />
              <Legend />
              <Bar dataKey={dataKey} fill="#8884d8" animationDuration={800}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        );
      
      case 'line':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={xKey} />
              <YAxis />
              <Tooltip 
                content={<CustomTooltip />}
                animationDuration={50}
                isAnimationActive={false}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey={dataKey} 
                stroke="#8884d8" 
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
                animationDuration={800}
              />
            </LineChart>
          </ResponsiveContainer>
        );
      
      case 'pie':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={true}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey={dataKey}
                nameKey={nameKey}
                animationDuration={800}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                content={<CustomTooltip />}
                animationDuration={50}
                isAnimationActive={false}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        );
      
      case 'area':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={xKey} />
              <YAxis />
              <Tooltip 
                content={<CustomTooltip />}
                animationDuration={50}
                isAnimationActive={false}
              />
              <Legend />
              <Area 
                type="monotone" 
                dataKey={dataKey} 
                stroke="#8884d8" 
                fill="#8884d8"
                fillOpacity={0.6}
                animationDuration={800}
              />
            </AreaChart>
          </ResponsiveContainer>
        );
      
      case 'scatter':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={xKey} name={xKey} />
              <YAxis dataKey={yKey} name={yKey} />
              <Tooltip 
                content={<CustomTooltip />}
                cursor={{ strokeDasharray: '3 3' }}
                animationDuration={50}
                isAnimationActive={false}
              />
              <Legend />
              <Scatter 
                name={title} 
                data={data} 
                fill="#8884d8"
                animationDuration={800}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        );
      
      default:
        return (
          <Box sx={{ p: 2, textAlign: 'center' }}>
            <Typography color="error">
              Неподдерживаемый тип диаграммы: {type}
            </Typography>
          </Box>
        );
    }
  };

  return (
    <Card 
      sx={{ 
        height: '100%',
        transition: 'box-shadow 0.2s',
        '&:hover': {
          boxShadow: 4
        }
      }}
    >
      <CardContent>
        <Typography 
          variant="h6" 
          component="div" 
          gutterBottom
          sx={{ mb: 2 }}
        >
          {title}
        </Typography>
        
        <Box sx={{ width: '100%', height: height }}>
          {data && data.length > 0 ? (
            renderChart()
          ) : (
            <Box 
              sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                height: '100%'
              }}
            >
              <Typography color="text.secondary">
                Нет данных для отображения
              </Typography>
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
});

ChartCard.displayName = 'ChartCard';

export default ChartCard;
