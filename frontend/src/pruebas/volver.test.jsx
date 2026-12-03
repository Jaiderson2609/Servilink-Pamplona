import { beforeEach, describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { pintar, sesionComo, simularApi } from './apoyo.jsx';
import Detalle from '../Detalle.jsx';

const SOLICITUD = { id: 12, estado: 'E07', oficio: 'Electricista', descripcion: 'x', expiraEn: '2099-01-01T00:00:00Z' };

beforeEach(() => { window.location.hash = '#/s/12'; });

describe('botón Volver del detalle de una solicitud', () => {
  it.each([
    ['HOGAR', '#/h/solicitudes'],
    ['TECNICO', '#/t/servicios'],
    ['ADMIN', '#/a/solicitudes'],
  ])('para %s regresa a su lista de solicitudes y no a la pantalla inicial', async (rol, destino) => {
    sesionComo({ id: 1, rol, nombre: 'Prueba' });
    simularApi({ 'GET /service-requests/12': SOLICITUD });
    pintar(<Detalle id={12} />);
    await userEvent.click(await screen.findByRole('button', { name: /Volver/ }));
    expect(window.location.hash).toBe(destino);
  });
});
