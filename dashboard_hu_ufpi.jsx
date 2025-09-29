import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function DashboardHUUFPI() {
  const [ano, setAno] = useState("2025");
  const [grupo, setGrupo] = useState("Todos");
  const [empenhado, setEmpenhado] = useState("Todos");
  const [liquidado, setLiquidado] = useState("Todos");
  const [periodo, setPeriodo] = useState("Todos");

  const COLORS = ["#2563eb", "#e11d48"];

  // Mock de dados (substituir pelo relatório real)
  const rawData = [
    { ano: "2025", grupo: "Pessoal", periodo: "1º Trimestre", orcado: 1000, empenhado: 800, liquidado: 600, pago: 500 },
    { ano: "2025", grupo: "Custeio", periodo: "1º Trimestre", orcado: 2000, empenhado: 1500, liquidado: 1200, pago: 1100 },
    { ano: "2025", grupo: "Investimentos", periodo: "2º Trimestre", orcado: 1500, empenhado: 1000, liquidado: 700, pago: 650 },
    { ano: "2024", grupo: "Pessoal", periodo: "Anual", orcado: 1200, empenhado: 950, liquidado: 800, pago: 750 }
  ];

  // Aplicar filtros dinamicamente
  const filteredData = useMemo(() => {
    return rawData.filter(item =>
      (ano === "Todos" || item.ano === ano) &&
      (grupo === "Todos" || item.grupo === grupo) &&
      (periodo === "Todos" || item.periodo === periodo) &&
      (empenhado === "Todos" || (empenhado === ">1000" ? item.empenhado > 1000 : item.empenhado <= 1000)) &&
      (liquidado === "Todos" || (liquidado === ">800" ? item.liquidado > 800 : item.liquidado <= 800))
    );
  }, [ano, grupo, periodo, empenhado, liquidado]);

  // Agregar para gráficos de pizza
  const totals = useMemo(() => {
    const orcado = filteredData.reduce((sum, d) => sum + d.orcado, 0);
    const empenhadoVal = filteredData.reduce((sum, d) => sum + d.empenhado, 0);
    const liquidadoVal = filteredData.reduce((sum, d) => sum + d.liquidado, 0);
    const pagoVal = filteredData.reduce((sum, d) => sum + d.pago, 0);
    return { orcado, empenhado: empenhadoVal, liquidado: liquidadoVal, pago: pagoVal };
  }, [filteredData]);

  const pieData1 = [
    { name: "Executado", value: totals.empenhado },
    { name: "Saldo", value: totals.orcado - totals.empenhado },
  ];
  const pieData2 = [
    { name: "Liquidado", value: totals.liquidado },
    { name: "Saldo", value: totals.orcado - totals.liquidado },
  ];
  const pieData3 = [
    { name: "Pago", value: totals.pago },
    { name: "Saldo", value: totals.orcado - totals.pago },
  ];

  return (
    <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Filtros */}
      <Card className="col-span-2 shadow-md rounded-2xl">
        <CardHeader>
          <CardTitle className="text-lg font-bold">Filtros</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4">
          <Select value={ano} onValueChange={setAno}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Ano" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Todos">Todos</SelectItem>
              <SelectItem value="2023">2023</SelectItem>
              <SelectItem value="2024">2024</SelectItem>
              <SelectItem value="2025">2025</SelectItem>
            </SelectContent>
          </Select>

          <Select value={grupo} onValueChange={setGrupo}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Grupo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Todos">Todos</SelectItem>
              <SelectItem value="Pessoal">Pessoal</SelectItem>
              <SelectItem value="Custeio">Custeio</SelectItem>
              <SelectItem value="Investimentos">Investimentos</SelectItem>
            </SelectContent>
          </Select>

          <Select value={empenhado} onValueChange={setEmpenhado}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Empenhado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Todos">Todos</SelectItem>
              <SelectItem value=">1000">Maior que 1000</SelectItem>
              <SelectItem value="<=1000">Até 1000</SelectItem>
            </SelectContent>
          </Select>

          <Select value={liquidado} onValueChange={setLiquidado}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Liquidado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Todos">Todos</SelectItem>
              <SelectItem value=">800">Maior que 800</SelectItem>
              <SelectItem value="<=800">Até 800</SelectItem>
            </SelectContent>
          </Select>

          <Select value={periodo} onValueChange={setPeriodo}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Período" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Todos">Todos</SelectItem>
              <SelectItem value="1º Trimestre">1º Trimestre</SelectItem>
              <SelectItem value="2º Trimestre">2º Trimestre</SelectItem>
              <SelectItem value="Anual">Anual</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Indicadores */}
      <Card className="col-span-2">
        <CardHeader>
          <CardTitle className="text-xl font-bold">Indicadores</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4 text-center font-semibold">
            <div>Grupo / Subgrupo</div>
            <div>Total Orçado: {totals.orcado}</div>
            <div>Total Empenhado: {totals.empenhado}</div>
            <div>Total Liquidado: {totals.liquidado}</div>
            <div>Total Pago: {totals.pago}</div>
          </div>
        </CardContent>
      </Card>

      {/* Gráficos de Pizza */}
      {[{ title: "% Execução Global", data: pieData1 }, { title: "% Empenho x Orçado", data: pieData2 }, { title: "% Pagos x Orçado", data: pieData3 }].map((chart, i) => (
        <Card key={i} className="shadow-md hover:shadow-lg transition rounded-2xl">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">{chart.title}</CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={chart.data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chart.data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      ))}

      {/* Gráfico de Barras */}
      <Card className="col-span-2 shadow-md hover:shadow-lg transition rounded-2xl">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Execução por Ranking</CardTitle>
        </CardHeader>
        <CardContent style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer>
            <BarChart data={filteredData}>
              <XAxis dataKey="grupo" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="empenhado" fill="#2563eb" radius={[6, 6, 0, 0]} />
              <Bar dataKey="liquidado" fill="#f59e0b" radius={[6, 6, 0, 0]} />
              <Bar dataKey="pago" fill="#16a34a" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
