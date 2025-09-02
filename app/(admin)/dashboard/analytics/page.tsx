"use client";

import React, { useEffect, useState } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import {
  AreaChart,
  BarChart3,
  ShoppingCart,
  Users,
  Activity,
  DollarSign,
} from "lucide-react";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { BarChart, LineChart, PieChart, Pie, Cell, ResponsiveContainer, CartesianGrid, XAxis, YAxis, Tooltip, Line, Bar, Legend } from "recharts";

import {
  LineChart as RechartsLineChart,
} from "recharts";

const sampleMetrics = [
  {
    title: "Total Sales",
    icon: <DollarSign size={20} />, 
    value: "$25,400",
    change: "+12.4%",
    timeframe: "This Month",
  },
  {
    title: "Orders",
    icon: <ShoppingCart size={20} />, 
    value: "1,832",
    change: "+4.2%",
    timeframe: "This Month",
  },
  {
    title: "Active Users",
    icon: <Users size={20} />, 
    value: "923",
    change: "+9.1%",
    timeframe: "Weekly",
  },
  {
    title: "Site Traffic",
    icon: <Activity size={20} />, 
    value: "48.2k",
    change: "+21.6%",
    timeframe: "Monthly",
  },
];

const lineChartData = [
  { name: "Week 1", sales: 4000, visitors: 2400 },
  { name: "Week 2", sales: 3000, visitors: 1398 },
  { name: "Week 3", sales: 2000, visitors: 9800 },
  { name: "Week 4", sales: 2780, visitors: 3908 },
];

const barChartData = [
  { name: "Q1", revenue: 10400 },
  { name: "Q2", revenue: 11800 },
  { name: "Q3", revenue: 9400 },
  { name: "Q4", revenue: 12800 },
];

const salesByRegion = [
  { region: "North America", value: 4000 },
  { region: "Europe", value: 3000 },
  { region: "Asia", value: 2000 },
  { region: "South America", value: 1000 },
];

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042"];

const salesData = [
  { month: "Jan", sales: 4000, visitors: 2400 },
  { month: "Feb", sales: 3000, visitors: 2210 },
  { month: "Mar", sales: 5000, visitors: 2290 },
  { month: "Apr", sales: 2780, visitors: 2000 },
  { month: "May", sales: 3890, visitors: 2181 },
  { month: "Jun", sales: 4490, visitors: 2500 },
];

const AnalyticsPage = () => {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="pb-12">
      <Breadcrumb className="text-sm text-muted-foreground">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/analytics">Analytics</BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="text-3xl font-bold mt-6 mb-4">Analytics</h1>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="sales">Sales</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
            {sampleMetrics.map((metric, idx) => (
              <Card key={idx} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-muted rounded-full">
                      {metric.icon}
                    </div>
                    <h4 className="text-md font-semibold">{metric.title}</h4>
                  </div>
                  <Badge variant="secondary">{metric.timeframe}</Badge>
                </div>
                <div className="mt-4 text-2xl font-bold">{metric.value}</div>
                <div className="text-xs text-muted-foreground">{metric.change} vs last period</div>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-4">
              <h3 className="text-lg font-semibold mb-2">Sales vs Visitors</h3>
              <ResponsiveContainer width="100%" height={250}>
                <RechartsLineChart data={lineChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="sales" stroke="#0ea5e9" strokeWidth={2} />
                  <Line type="monotone" dataKey="visitors" stroke="#10b981" strokeWidth={2} />
                </RechartsLineChart>
              </ResponsiveContainer>
            </Card>

            <Card className="p-4">
              <h3 className="text-lg font-semibold mb-2">Quarterly Revenue</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={barChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="revenue" fill="#6366f1" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>
        </TabsContent>

        {/* Additional tabs (sales, traffic, users) can follow similar pattern */}
               <TabsContent value="sales">
          <h2 className="text-xl font-semibold mb-4">Sales & Visitor Trends</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card><CardContent className="p-4">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={salesData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="sales" stroke="#8884d8" activeDot={{ r: 8 }} />
                  <Line type="monotone" dataKey="visitors" stroke="#82ca9d" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent></Card>

            <Card><CardContent className="p-4">
              <h3 className="font-medium mb-2">Sales by Region</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={salesByRegion} dataKey="value" nameKey="region" cx="50%" cy="50%" outerRadius={100} label>
                    {salesByRegion.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent></Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AnalyticsPage;
