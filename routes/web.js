const express = require('express');

const router = express.Router();

router.get('/', (req, res) => {
  res.render('pages/index', {
    title: 'Inicio',
    heading: 'Inicio',
    description: 'Bienvenido al sitio web con Express y EJS.'
  });
});

router.get('/nosotros', (req, res) => {
  res.render('pages/nosotros', {
    title: 'Nosotros',
    heading: 'Nosotros',
    description: 'Somos un equipo enfocado en construir aplicaciones web modernas.'
  });
});

router.get('/contactenos', (req, res) => {
  res.render('pages/contactenos', {
    title: 'Contactenos',
    heading: 'Contactenos',
    description: 'Escribenos y te responderemos pronto.'
  });
});

router.get('/servicios', (req, res) => {
  res.render('pages/servicios', {
    title: 'Servicios',
    heading: 'Servicios',
    services: ['Desarrollo web', 'Integracion de APIs', 'Soporte y mantenimiento']
  });
});

module.exports = router;
