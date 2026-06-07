const inventory = [
    // === 5 MOTOCICLETAS (Imágenes Únicas) ===
    {
        id: 1,
        name: "Yamaha MT-07",
        category: "moto",
        price: 8500.00,
        image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80",
        description: "Motor bicilíndrico de 689cc, diseño agresivo y ágil para la ciudad."
    },
    {
        id: 2,
        name: "Ducati Panigale V4",
        category: "moto",
        price: 28500.00,
        image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=600&q=80",
        description: "Superdeportiva con motor V4 de 1103cc, aerodinámica de MotoGP."
    },
    {
        id: 3,
        name: "BMW R 1250 GS",
        category: "moto",
        price: 18900.00,
        image: "https://images.unsplash.com/photo-1622185135505-2d795043d80b?auto=format&fit=crop&w=600&q=80",
        description: "La reina del adventure touring, motor boxer de 1254cc con ShiftCam."
    },
    {
        id: 4,
        name: "Harley-Davidson Iron 883",
        category: "moto",
        price: 10500.00,
        image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=600&q=80",
        description: "Clásica cruiser, motor Evolution de 883cc, estilo puro y robusto."
    },
    {
        id: 5,
        name: "Kawasaki Ninja 400",
        category: "moto",
        price: 6800.00,
        image: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=600&q=80",
        description: "Deportividad accesible, motor de 399cc con tecnología avanzada."
    },
    
    // === 5 ACCESORIOS PARA MOTOS (Imágenes Únicas) ===
    {
        id: 6,
        name: "Casco Integral Arai RX-7V",
        category: "accesorio",
        price: 750.00,
        image: "https://images.unsplash.com/photo-1589718426391-51c4314c0b8f?auto=format&fit=crop&w=600&q=80",
        description: "Casco racing de fibra de carbono, certificación FIM, visor Pinlock incluido."
    },
    {
        id: 7,
        name: "Guantes Alpinestars GP Plus R",
        category: "accesorio",
        price: 135.00,
        image: "https://images.unsplash.com/photo-1588629002806-36a5833360f3?auto=format&fit=crop&w=600&q=80",
        description: "Guantes deportivos con protección de carbono, cuero de canguro, pantalla táctil."
    },
    {
        id: 8,
        name: "Chaqueta Dainese Super Speed",
        category: "accesorio",
        price: 320.00,
        image: "https://images.unsplash.com/photo-1551028919-ac76c9028d1e?auto=format&fit=crop&w=600&q=80",
        description: "Chaqueta deportiva con protecciones CE, inserciones elásticas, transpirable."
    },
    {
        id: 9,
        name: "Botas Alpinestars Supertech R",
        category: "accesorio",
        price: 580.00,
        image: "https://images.unsplash.com/photo-1616423664045-6cd9b6f8a20a?auto=format&fit=crop&w=600&q=80",
        description: "Botas racing con sistema de deslizamiento y protección de tobillo patentada."
    },
    {
        id: 10,
        name: "Candado de Disco Oxford Alarm",
        category: "accesorio",
        price: 85.00,
        image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=600&q=80",
        description: "Candado de disco 14mm, alarma 120dB, sensor de movimiento y LED indicador."
    }
];