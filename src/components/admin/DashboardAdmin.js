// src/components/admin/DashboardAdmin.js
import React, { useState, useEffect } from 'react';
import { Card } from 'primereact/card';
import { Chart } from 'primereact/chart';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Tag } from 'primereact/tag';
import { Button } from 'primereact/button';
import { Calendar } from 'primereact/calendar';
import api from '../../config/axios';
import './DashboardAdmin.css';

const DashboardAdmin = () => {
  const [stats, setStats] = useState({
    totalLotes: 0,
    totalCompras: 0,
    totalIngresos: 0,
    lotesActivos: 0
  });
  
  const [recentCompras, setRecentCompras] = useState([]);
  const [chartData, setChartData] = useState({});
  const [chartOptions, setChartOptions] = useState({});
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    fetchDashboardData();
    initChart();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Obtener datos del dashboard
      const [lotesRes, comprasRes, compradoresRes] = await Promise.all([
        api.get('/lote/todos'),
        api.get('/compra/todos'),
        api.get('/comprador/todos')
      ]);

      const totalIngresos = comprasRes.data.reduce((sum, compra) => 
        sum + parseFloat(compra.precio_total), 0
      );

      setStats({
        totalLotes: lotesRes.data.length,
        totalCompras: comprasRes.data.length,
        totalIngresos,
        lotesActivos: lotesRes.data.filter(l => l.disponibilidad).length
      });

      setRecentCompras(comprasRes.data.slice(0, 5));
    } catch (error) {
      console.error('Error cargando dashboard:', error);
    }
  };

  const initChart = () => {
    const documentStyle = getComputedStyle(document.documentElement);
    
    const data = {
      labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
      datasets: [
        {
          label: 'Compras',
          data: [65, 59, 80, 81, 56, 55],
          fill: false,
          borderColor: documentStyle.getPropertyValue('--blue-500'),
          tension: 0.4
        },
        {
          label: 'Ingresos ($)',
          data: [28000, 32000, 41000, 39000, 52000, 48000],
          fill: false,
          borderColor: documentStyle.getPropertyValue('--green-500'),
          tension: 0.4
        }
      ]
    };
    
    const options = {
      maintainAspectRatio: false,
      aspectRatio: 0.6,
      plugins: {
        legend: {
          labels: {
            color: documentStyle.getPropertyValue('--text-color')
          }
        }
      },
      scales: {
        x: {
          ticks: {
            color: documentStyle.getPropertyValue('--text-color-secondary')
          },
          grid: {
            color: documentStyle.getPropertyValue('--surface-border')
          }
        },
        y: {
          ticks: {
            color: documentStyle.getPropertyValue('--text-color-secondary')
          },
          grid: {
            color: documentStyle.getPropertyValue('--surface-border')
          }
        }
      }
    };

    setChartData(data);
    setChartOptions(options);
  };

  const statusBodyTemplate = (rowData) => {
    return (
      <Tag 
        value={rowData.estado || 'Completada'} 
        severity={rowData.estado === 'Pendiente' ? 'warning' : 'success'}
      />
    );
  };

  const precioBodyTemplate = (rowData) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(rowData.precio_total);
  };

  return (
    <div className="dashboard-admin">
      <div className="mb-4">
        <h1 className="text-3xl font-bold">Panel de Administración</h1>
        <p className="text-gray-600">Bienvenido al sistema de gestión de la lonja</p>
      </div>

      {/* Stats Cards */}
      <div className="grid mb-5">
        <div className="col-12 md:col-6 lg:col-3">
          <Card className="stat-card">
            <div className="flex justify-content-between align-items-center">
              <div>
                <span className="block text-gray-500 font-medium">Total Lotes</span>
                <span className="text-3xl font-bold">{stats.totalLotes}</span>
              </div>
              <i className="pi pi-box text-4xl text-blue-500"></i>
            </div>
          </Card>
        </div>
        <div className="col-12 md:col-6 lg:col-3">
          <Card className="stat-card">
            <div className="flex justify-content-between align-items-center">
              <div>
                <span className="block text-gray-500 font-medium">Compras Hoy</span>
                <span className="text-3xl font-bold">{stats.totalCompras}</span>
              </div>
              <i className="pi pi-shopping-cart text-4xl text-green-500"></i>
            </div>
          </Card>
        </div>
        <div className="col-12 md:col-6 lg:col-3">
          <Card className="stat-card">
            <div className="flex justify-content-between align-items-center">
              <div>
                <span className="block text-gray-500 font-medium">Ingresos Totales</span>
                <span className="text-3xl font-bold">
                  ${stats.totalIngresos.toLocaleString()}
                </span>
              </div>
              <i className="pi pi-money-bill text-4xl text-orange-500"></i>
            </div>
          </Card>
        </div>
        <div className="col-12 md:col-6 lg:col-3">
          <Card className="stat-card">
            <div className="flex justify-content-between align-items-center">
              <div>
                <span className="block text-gray-500 font-medium">Lotes Activos</span>
                <span className="text-3xl font-bold">{stats.lotesActivos}</span>
              </div>
              <i className="pi pi-check-circle text-4xl text-purple-500"></i>
            </div>
          </Card>
        </div>
      </div>

      {/* Chart and Recent Activity */}
      <div className="grid">
        <div className="col-12 lg:col-8">
          <Card title="Tendencias de Ventas" className="h-full">
            <Chart type="line" data={chartData} options={chartOptions} />
          </Card>
        </div>
        
        <div className="col-12 lg:col-4">
          <Card title="Filtrar por Fecha">
            <div className="mb-3">
              <label className="block mb-2">Seleccionar fecha</label>
              <Calendar 
                value={date} 
                onChange={(e) => setDate(e.value)}
                dateFormat="dd/mm/yy"
                className="w-full"
              />
            </div>
            <Button 
              label="Ver Reporte Diario" 
              icon="pi pi-chart-bar"
              className="w-full"
            />
          </Card>
        </div>
      </div>

      {/* Recent Compras */}
      <div className="mt-4">
        <Card title="Compras Recientes">
          <DataTable value={recentCompras} paginator rows={5}>
            <Column field="id_cmp" header="ID"></Column>
            <Column field="fecha_cmp" header="Fecha"></Column>
            <Column field="id_lte" header="Lote ID"></Column>
            <Column field="codigo_cpr" header="Comprador"></Column>
            <Column 
              field="precio_total" 
              header="Total" 
              body={precioBodyTemplate}
            ></Column>
            <Column 
              field="estado" 
              header="Estado" 
              body={statusBodyTemplate}
            ></Column>
          </DataTable>
        </Card>
      </div>
    </div>
  );
};

export default DashboardAdmin;