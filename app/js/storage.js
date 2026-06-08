/* global localStorage */

var RealtorStorage = (function () {
  'use strict';

  var KEYS = {
    PROPERTIES: 'realtor.properties',
    TENANTS: 'realtor.tenants',
    RENTALS: 'realtor.rentals',
    FLASH: 'realtor.flash'
  };

  var PROPERTY_STATUS = {
    AVAILABLE: 'disponible',
    RENTED: 'rentada',
    MAINTENANCE: 'en mantenimiento'
  };

  var CONTRACT_STATUS = {
    ACTIVE: 'activo',
    PENDIENTE: 'pendiente',
    FINALIZADO: 'finalizado'
  };

  function generateId() {
    return 'id-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
  }

  function createSeedPhotoUrl(id) {
    return 'https://picsum.photos/seed/' + id + '/800/500';
  }

  function nowISO() {
    return new Date().toISOString();
  }

  // --- Seed data ---

  function buildSeed() {
    var now = nowISO();

    var properties = [
      {
        id: 'prop-1',
        title: 'Departamento Centro Histórico',
        address: 'Calle Real 123, Centro, CDMX',
        price: 8500,
        description: 'Hermoso departamento de 2 recámaras en el corazón del centro histórico. Techos altos, balcón con vista a la plaza principal.',
        status: PROPERTY_STATUS.AVAILABLE,
        bedrooms: 2,
        bathrooms: 1,
        image: createSeedPhotoUrl('prop-1'),
        createdAt: now,
        updatedAt: now
      },
      {
        id: 'prop-2',
        title: 'Casa Familiar Jardines',
        address: 'Av. Las Flores 456, Jardines del Sur, CDMX',
        price: 15000,
        description: 'Amplia casa de 3 recámaras con jardín, cochera para 2 autos y cuarto de servicio. Ideal para familias.',
        status: PROPERTY_STATUS.RENTED,
        bedrooms: 3,
        bathrooms: 2,
        image: createSeedPhotoUrl('prop-2'),
        createdAt: now,
        updatedAt: now
      },
      {
        id: 'prop-3',
        title: 'Loft Moderno Condesa',
        address: 'Calle Ámsterdam 78, Condesa, CDMX',
        price: 12000,
        description: 'Loft de diseño contemporáneo con acabados de lujo. Espacio abierto, cocina integral y roof garden privado.',
        status: PROPERTY_STATUS.AVAILABLE,
        bedrooms: 1,
        bathrooms: 1,
        image: createSeedPhotoUrl('prop-3'),
        createdAt: now,
        updatedAt: now
      },
      {
        id: 'prop-4',
        title: 'Penthouse Vista Norte',
        address: 'Blvd. Insurgentes 890, Santa Fe, CDMX',
        price: 25000,
        description: 'Espectacular penthouse con vista panorámica de la ciudad. 3 recámaras, terraza amplia y amenidades de lujo.',
        status: PROPERTY_STATUS.MAINTENANCE,
        bedrooms: 3,
        bathrooms: 3,
        image: createSeedPhotoUrl('prop-4'),
        createdAt: now,
        updatedAt: now
      },
      {
        id: 'prop-5',
        title: 'Estudio Roma Norte',
        address: 'Calle Colima 234, Roma Norte, CDMX',
        price: 7000,
        description: 'Acogedor estudio completamente amueblado en una de las mejores zonas de la ciudad. Cerca de restaurantes y transporte.',
        status: PROPERTY_STATUS.AVAILABLE,
        bedrooms: 1,
        bathrooms: 1,
        image: createSeedPhotoUrl('prop-5'),
        createdAt: now,
        updatedAt: now
      },
      {
        id: 'prop-6',
        title: 'Casa Colonial Coyoacán',
        address: 'Calle Francisco Sosa 567, Coyoacán, CDMX',
        price: 18000,
        description: 'Encantadora casa de estilo colonial con patio central, fuente y jardín. 4 recámaras, biblioteca y estudio.',
        status: PROPERTY_STATUS.RENTED,
        bedrooms: 4,
        bathrooms: 3,
        image: createSeedPhotoUrl('prop-6'),
        createdAt: now,
        updatedAt: now
      }
    ];

    var tenants = [
      {
        id: 'tenant-1',
        name: 'María García López',
        email: 'maria.garcia@email.com',
        phone: '55-1234-5678',
        documentId: 'ID-MGL-001',
        notes: 'Excelente historial de pagos. Prefiere comunicación por email.',
        createdAt: now,
        updatedAt: now
      },
      {
        id: 'tenant-2',
        name: 'Carlos Mendoza Ruiz',
        email: 'carlos.mendoza@email.com',
        phone: '55-8765-4321',
        documentId: 'ID-CMR-002',
        notes: 'Ingeniero de software. Tiene 2 mascotas pequeñas.',
        createdAt: now,
        updatedAt: now
      },
      {
        id: 'tenant-3',
        name: 'Ana Sofía Hernández',
        email: 'ana.hernandez@email.com',
        phone: '55-2468-1357',
        documentId: 'ID-ASH-003',
        notes: 'Estudiante de posgrado. Referencias laborales verificadas.',
        createdAt: now,
        updatedAt: now
      }
    ];

    var rentals = [
      {
        id: 'rental-1',
        propertyId: 'prop-2',
        tenantId: 'tenant-1',
        startDate: '2025-01-15',
        endDate: '2026-01-14',
        rentAmount: 15000,
        contractStatus: CONTRACT_STATUS.ACTIVE,
        createdAt: now
      },
      {
        id: 'rental-2',
        propertyId: 'prop-6',
        tenantId: 'tenant-2',
        startDate: '2025-03-01',
        endDate: '2026-02-28',
        rentAmount: 18000,
        contractStatus: CONTRACT_STATUS.ACTIVE,
        createdAt: now
      }
    ];

    return {
      properties: properties,
      tenants: tenants,
      rentals: rentals
    };
  }

  // --- Core operations ---

  function read(key) {
    var raw = localStorage.getItem(key);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  function write(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  function init() {
    var existing = read(KEYS.PROPERTIES);
    if (existing && existing.length > 0) return;

    var seed = buildSeed();
    write(KEYS.PROPERTIES, seed.properties);
    write(KEYS.TENANTS, seed.tenants);
    write(KEYS.RENTALS, seed.rentals);
    write(KEYS.FLASH, null);
  }

  // --- Properties ---

  function getProperties() {
    return read(KEYS.PROPERTIES) || [];
  }

  function getPropertyById(id) {
    var list = getProperties();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function saveProperty(prop) {
    var list = getProperties();
    var now = nowISO();
    if (!prop.id) {
      prop.id = generateId();
      prop.createdAt = now;
      prop.updatedAt = now;
      list.push(prop);
    } else {
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === prop.id) {
          prop.updatedAt = now;
          list[i] = prop;
          break;
        }
      }
    }
    write(KEYS.PROPERTIES, list);
    return prop;
  }

  function deleteProperty(id) {
    var list = getProperties();
    var filtered = [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id !== id) filtered.push(list[i]);
    }
    write(KEYS.PROPERTIES, filtered);
  }

  // --- Tenants ---

  function getTenants() {
    return read(KEYS.TENANTS) || [];
  }

  function getTenantById(id) {
    var list = getTenants();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function saveTenant(tenant) {
    var list = getTenants();
    var now = nowISO();
    if (!tenant.id) {
      tenant.id = generateId();
      tenant.createdAt = now;
      tenant.updatedAt = now;
      list.push(tenant);
    } else {
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === tenant.id) {
          tenant.updatedAt = now;
          list[i] = tenant;
          break;
        }
      }
    }
    write(KEYS.TENANTS, list);
    return tenant;
  }

  function deleteTenant(id) {
    var list = getTenants();
    var filtered = [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id !== id) filtered.push(list[i]);
    }
    write(KEYS.TENANTS, filtered);
  }

  // --- Rentals ---

  function getRentals() {
    return read(KEYS.RENTALS) || [];
  }

  function getRentalById(id) {
    var list = getRentals();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function saveRental(rental) {
    var list = getRentals();
    var now = nowISO();
    if (!rental.id) {
      rental.id = generateId();
      rental.createdAt = now;
      list.push(rental);
    } else {
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === rental.id) {
          list[i] = rental;
          break;
        }
      }
    }
    write(KEYS.RENTALS, list);
    return rental;
  }

  function deleteRental(id) {
    var list = getRentals();
    var filtered = [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id !== id) filtered.push(list[i]);
    }
    write(KEYS.RENTALS, filtered);
  }

  // --- Flash messages ---

  function setFlash(message) {
    write(KEYS.FLASH, message);
  }

  function getFlash() {
    var msg = read(KEYS.FLASH);
    write(KEYS.FLASH, null);
    return msg;
  }

  // --- Public API ---

  return {
    KEYS: KEYS,
    PROPERTY_STATUS: PROPERTY_STATUS,
    CONTRACT_STATUS: CONTRACT_STATUS,
    generateId: generateId,
    createSeedPhotoUrl: createSeedPhotoUrl,
    init: init,
    getProperties: getProperties,
    getPropertyById: getPropertyById,
    saveProperty: saveProperty,
    deleteProperty: deleteProperty,
    getTenants: getTenants,
    getTenantById: getTenantById,
    saveTenant: saveTenant,
    deleteTenant: deleteTenant,
    getRentals: getRentals,
    getRentalById: getRentalById,
    saveRental: saveRental,
    deleteRental: deleteRental,
    setFlash: setFlash,
    getFlash: getFlash
  };
})();
