// src/components/admin/EspecieManager.js
import React, { useState, useEffect } from 'react';
import { Card } from 'primereact/card';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Dropdown } from 'primereact/dropdown';
import { Checkbox } from 'primereact/checkbox';
import { FileUpload } from 'primereact/fileupload';
import { Toast } from 'primereact/toast';
import { Tag } from 'primereact/tag';
import { especiesAPI } from '../../services/api';
import { uploadAPI } from '../../services/upload';
import { lotesAPI } from '../../services/api';
import { tiposAPI } from '../../services/api';
import './EspecieManager.css';

const EspecieManager = () => {
  const [especies, setEspecies] = useState([]);
  const [lotes, setLotes] = useState([]);
  const [tipos, setTipos] = useState([]);
  const [selectedEspecie, setSelectedEspecie] = useState(null);
  const [dialogVisible, setDialogVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const toast = React.useRef(null);

  const [formData, setFormData] = useState({
    nombre: '',
    id_lte: '',
    id_tpo: '',
    descripcion: '',
    disponibilidad: true
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [especiesRes, lotesRes, tiposRes] = await Promise.all([
        especiesAPI.getAll(),
        lotesAPI.getAll(),
        tiposAPI.getAll()
      ]);
      
      setEspecies(especiesRes.data);
      setLotes(lotesRes.data);
      setTipos(tiposRes.data);
    } catch (error) {
      showError('Error cargando datos');
    } finally {
      setLoading(false);
    }
  };

  const showSuccess = (message) => {
    toast.current.show({
      severity: 'success',
      summary: 'Éxito',
      detail: message,
      life: 3000
    });
  };

  const showError = (message) => {
    toast.current.show({
      severity: 'error',
      summary: 'Error',
      detail: message,
      life: 3000
    });
  };

  const handleFileSelect = (e) => {
    const file = e.files[0];
    if (file) {
      setImageFile(file);
      
      // Crear preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      
      let especieData = { ...formData };
      
      // Si hay imagen nueva, subirla primero
      if (imageFile) {
        const uploadResponse = await uploadAPI.uploadImage(imageFile);
        especieData.imagen_url = uploadResponse.url;
        especieData.imagen_public_id = uploadResponse.public_id;
      }
      
      if (selectedEspecie) {
        // Actualizar
        await especiesAPI.update(selectedEspecie.id_epe, especieData);
        showSuccess('Especie actualizada exitosamente');
      } else {
        // Crear nueva
        await especiesAPI.create(especieData);
        showSuccess('Especie creada exitosamente');
      }
      
      resetForm();
      fetchData();
      setDialogVisible(false);
    } catch (error) {
      showError('Error al guardar la especie');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      nombre: '',
      id_lte: '',
      id_tpo: '',
      descripcion: '',
      disponibilidad: true
    });
    setSelectedEspecie(null);
    setImageFile(null);
    setImagePreview(null);
  };

  const handleEdit = (especie) => {
    setSelectedEspecie(especie);
    setFormData({
      nombre: especie.nombre,
      id_lte: especie.id_lte,
      id_tpo: especie.id_tpo,
      descripcion: especie.descripcion || '',
      disponibilidad: especie.disponibilidad
    });
    if (especie.imagen_url) {
      setImagePreview(especie.imagen_url);
    }
    setDialogVisible(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta especie?')) {
      try {
        await especiesAPI.delete(id);
        showSuccess('Especie eliminada exitosamente');
        fetchData();
      } catch (error) {
        showError('Error al eliminar la especie');
      }
    }
  };

  const imageBodyTemplate = (rowData) => {
    return rowData.imagen_url ? (
      <img 
        src={rowData.imagen_url} 
        alt={rowData.nombre}
        className="especie-image"
        style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }}
      />
    ) : (
      <i className="pi pi-image text-gray-400" style={{ fontSize: '2rem' }}></i>
    );
  };

  const disponibilidadBodyTemplate = (rowData) => {
    return (
      <Tag 
        value={rowData.disponibilidad ? 'Disponible' : 'No disponible'} 
        severity={rowData.disponibilidad ? 'success' : 'danger'}
      />
    );
  };

  const accionesBodyTemplate = (rowData) => {
    return (
      <div className="flex gap-1">
        <Button 
          icon="pi pi-pencil" 
          className="p-button-rounded p-button-text p-button-sm"
          onClick={() => handleEdit(rowData)}
        />
        <Button 
          icon="pi pi-trash" 
          className="p-button-rounded p-button-text p-button-sm p-button-danger"
          onClick={() => handleDelete(rowData.id_epe)}
        />
      </div>
    );
  };

  return (
    <div className="especie-manager">
      <Toast ref={toast} />
      
      <div className="mb-4">
        <div className="flex justify-content-between align-items-center">
          <div>
            <h1 className="text-3xl font-bold">Gestión de Especies</h1>
            <p className="text-gray-600">Administra las especies disponibles</p>
          </div>
          <Button 
            label="Nueva Especie" 
            icon="pi pi-plus"
            onClick={() => {
              resetForm();
              setDialogVisible(true);
            }}
          />
        </div>
      </div>

      <Card>
        <DataTable 
          value={especies} 
          loading={loading}
          paginator 
          rows={10}
          emptyMessage="No hay especies registradas"
        >
          <Column header="Imagen" body={imageBodyTemplate} style={{ width: '80px' }} />
          <Column field="nombre" header="Nombre" sortable />
          <Column field="id_lte" header="Lote ID" />
          <Column field="id_tpo" header="Tipo ID" />
          <Column field="disponibilidad" header="Estado" body={disponibilidadBodyTemplate} />
          <Column field="descripcion" header="Descripción" />
          <Column header="Acciones" body={accionesBodyTemplate} style={{ width: '120px' }} />
        </DataTable>
      </Card>

      <Dialog 
        header={selectedEspecie ? "Editar Especie" : "Nueva Especie"} 
        visible={dialogVisible}
        style={{ width: '50vw' }}
        onHide={() => {
          setDialogVisible(false);
          resetForm();
        }}
      >
        <div className="p-fluid grid">
          <div className="col-12 md:col-6">
            <div className="field">
              <label htmlFor="nombre">Nombre *</label>
              <InputText
                id="nombre"
                value={formData.nombre}
                onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                required
              />
            </div>
          </div>
          
          <div className="col-12 md:col-6">
            <div className="field">
              <label htmlFor="id_lte">Lote *</label>
              <Dropdown
                id="id_lte"
                value={formData.id_lte}
                onChange={(e) => setFormData({...formData, id_lte: e.value})}
                options={lotes.map(l => ({ label: `Lote #${l.id_lte}`, value: l.id_lte }))}
                placeholder="Selecciona un lote"
                required
              />
            </div>
          </div>
          
          <div className="col-12 md:col-6">
            <div className="field">
              <label htmlFor="id_tpo">Tipo *</label>
              <Dropdown
                id="id_tpo"
                value={formData.id_tpo}
                onChange={(e) => setFormData({...formData, id_tpo: e.value})}
                options={tipos.map(t => ({ label: t.nombre, value: t.id_tpo }))}
                placeholder="Selecciona un tipo"
                required
              />
            </div>
          </div>
          
          <div className="col-12 md:col-6">
            <div className="field">
              <label htmlFor="disponibilidad" className="block mb-2">
                Disponibilidad
              </label>
              <Checkbox
                inputId="disponibilidad"
                checked={formData.disponibilidad}
                onChange={(e) => setFormData({...formData, disponibilidad: e.checked})}
              />
              <label htmlFor="disponibilidad" className="ml-2">
                Disponible para venta
              </label>
            </div>
          </div>
          
          <div className="col-12">
            <div className="field">
              <label htmlFor="descripcion">Descripción</label>
              <InputTextarea
                id="descripcion"
                value={formData.descripcion}
                onChange={(e) => setFormData({...formData, descripcion: e.target.value})}
                rows={3}
              />
            </div>
          </div>
          
          <div className="col-12">
            <div className="field">
              <label htmlFor="imagen">Imagen</label>
              <FileUpload
                mode="basic"
                name="imagen"
                accept="image/*"
                maxFileSize={5000000}
                chooseLabel="Seleccionar Imagen"
                onSelect={handleFileSelect}
                className="w-full"
              />
              
              {imagePreview && (
                <div className="mt-3">
                  <p className="mb-2">Vista previa:</p>
                  <img 
                    src={imagePreview} 
                    alt="Preview"
                    className="border-round"
                    style={{ maxWidth: '200px', maxHeight: '200px' }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div className="flex justify-content-end gap-2 mt-4">
          <Button 
            label="Cancelar" 
            icon="pi pi-times" 
            onClick={() => setDialogVisible(false)}
            className="p-button-text"
          />
          <Button 
            label={selectedEspecie ? "Actualizar" : "Guardar"} 
            icon="pi pi-check"
            onClick={handleSubmit}
            loading={loading}
          />
        </div>
      </Dialog>
    </div>
  );
};

export default EspecieManager;