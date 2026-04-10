import { useEffect, useRef, useState } from 'react'
import mapboxgl from 'mapbox-gl'
import GeoJSON from 'geojson'
import 'mapbox-gl/dist/mapbox-gl.css'

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN

interface LugarTuristico {
  type: string
  geometry: {
    type: string
    coordinates: number[][][] | number[][]
  }
  properties: {
    id: string
    nombre: string
    departamento: string
    tipo: string
    descripcion?: string
    horarios?: string
    precio?: string
    contacto?: string
    direccion?: string
  }
}

function App() {
  const mapContainer = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<mapboxgl.Map | null>(null)
  const [lugares, setLugares] = useState<LugarTuristico[]>([])
  const [popup] = useState<mapboxgl.Popup | null>(null)

  // Fetch lugares turísticos
  useEffect(() => {
    const fetchLugares = async () => {
      try {
        const response = await fetch('http://localhost:3333/api/lugaresTuristicos')
        const data = await response.json()
        setLugares(data.lugaresTuristicos.features || [])
      } catch (error) {
        console.error('Error cargando lugares turísticos:', error)
      }
    }
    fetchLugares()
  }, [])

  useEffect(() => {
    if (!mapContainer.current) return

    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: [-64.7, -16.5],
      zoom: 5,
      pitch: 65,
      bearing: 30,
      antialias: true,
      minZoom: 0,
      maxZoom: 22
    })

    mapRef.current = map

    map.addControl(
      new mapboxgl.NavigationControl({
        visualizePitch: true,
        showZoom: true,
        showCompass: true
      })
    )

    map.on('load', () => {
      // Edificios 3D
      map.addLayer({
        id: '3d-buildings',
        source: 'composite',
        'source-layer': 'building',
        type: 'fill-extrusion',
        minzoom: 0,
        paint: {
          'fill-extrusion-color': [
            'interpolate',
            ['linear'],
            ['get', 'height'],
            0,
            '#00D2FF',
            20,
            '#FF007F',
            50,
            '#FFD700',
            100,
            '#FF4500',
            200,
            '#FF00FF'
          ],
          'fill-extrusion-height': ['get', 'height'],
          'fill-extrusion-base': ['get', 'min_height'],
          'fill-extrusion-opacity': 0.95
        }
      })

      map.addLayer({
        id: 'building-shadows',
        type: 'fill-extrusion',
        source: 'composite',
        'source-layer': 'building',
        minzoom: 0,
        paint: {
          'fill-extrusion-color': 'rgba(0,0,0,0.6)',
          'fill-extrusion-height': ['get', 'height'],
          'fill-extrusion-base': ['get', 'min_height'],
          'fill-extrusion-opacity': 0.5,
          'fill-extrusion-translate': [8, 8]
        }
      })

      // Estilos del mapa
      if (map.getLayer('water')) {
        map.setPaintProperty('water', 'fill-color', '#0A0A0C')
      }

      if (map.getLayer('park')) {
        map.setPaintProperty('park', 'fill-color', '#1A1A1E')
      }

      if (map.getLayer('road')) {
        map.setPaintProperty('road', 'line-color', '#2A2A2E')
      }

      map.setLight({
        anchor: 'viewport',
        position: [1.5, 60, 70],
        color: '#FFFFFF',
        intensity: 0.6
      })

      map.setFog({
        color: 'rgba(10, 10, 12, 0.8)',
        range: [1, 3]
      })

      // Agregar lugares turísticos en 3D
      if (lugares.length > 0) {
        lugares.forEach(lugar => {
          // Determinar color y altura según el tipo
          let color = '#FFD700'
          let altura = 50

          switch (lugar.properties.tipo) {
            case 'NATURAL':
              color = '#00FF88'
              altura = 80
              break
            case 'CULTURAL':
              color = '#FF6B6B'
              altura = 60
              break
            case 'HISTORICO':
              color = '#FFD700'
              altura = 70
              break
            default:
              color = '#FF69B4'
              altura = 50
          }

          // Si es polígono
          if (lugar.geometry.type === 'Polygon') {
            const sourceId = `lugar-${lugar.properties.id}`
            map.addSource(sourceId, {
              type: 'geojson',
              data: {
                type: 'Feature',
                geometry: lugar.geometry as GeoJSON.Geometry,
                properties: lugar.properties
              }
            })

            // Capa de extrusión 3D
            map.addLayer({
              id: `extrusion-${lugar.properties.id}`,
              type: 'fill-extrusion',
              source: sourceId,
              minzoom: 0,
              paint: {
                'fill-extrusion-color': color,
                'fill-extrusion-height': altura,
                'fill-extrusion-base': 0,
                'fill-extrusion-opacity': 0.85
              }
            })

            // Borde del polígono
            map.addLayer({
              id: `line-${lugar.properties.id}`,
              type: 'line',
              source: sourceId,
              minzoom: 0,
              paint: {
                'line-color': color,
                'line-width': 3,
                'line-opacity': 0.9
              }
            })

            // HOVER para mostrar información (en lugar de click)
            let hoverPopup: mapboxgl.Popup | null = null

            map.on('mouseenter', `extrusion-${lugar.properties.id}`, e => {
              map.getCanvas().style.cursor = 'pointer'
              map.setPaintProperty(
                `extrusion-${lugar.properties.id}`,
                'fill-extrusion-opacity',
                0.95
              )

              // Crear contenido HTML con toda la información
              const popupContent = `
                <div style="
                  font-family: system-ui, -apple-system, sans-serif;
                  padding: 15px;
                  min-width: 280px;
                  max-width: 350px;
                  background: rgba(0,0,0,0.95);
                  border-radius: 16px;
                  border-left: 4px solid ${color};
                  box-shadow: 0 4px 20px rgba(0,0,0,0.5);
                ">
                  <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 12px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 10px;">
                    <span style="font-size: 28px;">🏛️</span>
                    <h2 style="margin: 0; color: ${color}; font-size: 18px; font-weight: 600;">
                      ${lugar.properties.nombre}
                    </h2>
                  </div>
                  
                  <div style="margin-bottom: 12px;">
                    <div style="display: flex; margin-bottom: 8px;">
                      <span style="min-width: 100px; color: #aaa; font-size: 13px;">📌 Departamento:</span>
                      <span style="color: #fff; font-weight: 500; font-size: 13px;">${lugar.properties.departamento}</span>
                    </div>
                    
                    <div style="display: flex; margin-bottom: 8px;">
                      <span style="min-width: 100px; color: #aaa; font-size: 13px;">🏷️ Tipo:</span>
                      <span style="color: ${color}; font-weight: 600; font-size: 13px;">${lugar.properties.tipo}</span>
                    </div>
                    
                    ${
                      lugar.properties.descripcion
                        ? `
                      <div style="margin-bottom: 8px;">
                        <div style="color: #aaa; font-size: 13px; margin-bottom: 4px;">📝 Descripción:</div>
                        <div style="color: #fff; font-size: 12px; line-height: 1.4;">${lugar.properties.descripcion}</div>
                      </div>
                    `
                        : ''
                    }
                    
                    ${
                      lugar.properties.direccion
                        ? `
                      <div style="display: flex; margin-bottom: 8px;">
                        <span style="min-width: 100px; color: #aaa; font-size: 13px;">📍 Dirección:</span>
                        <span style="color: #fff; font-size: 13px;">${lugar.properties.direccion}</span>
                      </div>
                    `
                        : ''
                    }
                    
                    ${
                      lugar.properties.horarios
                        ? `
                      <div style="display: flex; margin-bottom: 8px;">
                        <span style="min-width: 100px; color: #aaa; font-size: 13px;">⏰ Horarios:</span>
                        <span style="color: #fff; font-size: 13px;">${lugar.properties.horarios}</span>
                      </div>
                    `
                        : ''
                    }
                    
                    ${
                      lugar.properties.precio
                        ? `
                      <div style="display: flex; margin-bottom: 8px;">
                        <span style="min-width: 100px; color: #aaa; font-size: 13px;">💰 Precio:</span>
                        <span style="color: #00FF88; font-weight: 600; font-size: 13px;">${lugar.properties.precio}</span>
                      </div>
                    `
                        : ''
                    }
                    
                    ${
                      lugar.properties.contacto
                        ? `
                      <div style="display: flex; margin-bottom: 8px;">
                        <span style="min-width: 100px; color: #aaa; font-size: 13px;">📞 Contacto:</span>
                        <span style="color: #fff; font-size: 13px;">${lugar.properties.contacto}</span>
                      </div>
                    `
                        : ''
                    }
                  </div>
                  
                  <div style="
                    margin-top: 12px;
                    padding-top: 10px;
                    border-top: 1px solid rgba(255,255,255,0.1);
                    font-size: 11px;
                    color: #888;
                    text-align: center;
                  ">
                    ID: ${lugar.properties.id.substring(0, 8)}...
                  </div>
                </div>
              `

              // Crear y mostrar popup en hover
              if (hoverPopup) {
                hoverPopup.remove()
              }

              hoverPopup = new mapboxgl.Popup({
                offset: 25,
                closeButton: false,
                closeOnClick: false,
                className: 'custom-popup',
                maxWidth: '380px'
              })
                .setLngLat(e.lngLat)
                .setHTML(popupContent)
                .addTo(map)
            })

            map.on('mouseleave', `extrusion-${lugar.properties.id}`, () => {
              map.getCanvas().style.cursor = ''
              map.setPaintProperty(
                `extrusion-${lugar.properties.id}`,
                'fill-extrusion-opacity',
                0.85
              )

              // Remover popup al salir
              if (hoverPopup) {
                hoverPopup.remove()
                hoverPopup = null
              }
            })
          }
        })
      }
    })

    const handleResize = () => {
      if (mapRef.current) {
        mapRef.current.resize()
      }
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      if (popup) popup.remove()
      if (mapRef.current) mapRef.current.remove()
    }
  }, [lugares])

  return (
    <>
      <div
        ref={mapContainer}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          width: '100%',
          height: '100%',
          margin: 0,
          padding: 0,
          overflow: 'hidden'
        }}
      />
      <style>{`
        .custom-popup .mapboxgl-popup-content {
          padding: 0 !important;
          background: transparent !important;
          box-shadow: none !important;
          border-radius: 16px !important;
        }
        .mapboxgl-popup-tip {
          border-top-color: rgba(0,0,0,0.95) !important;
        }
      `}</style>
    </>
  )
}

export default App
