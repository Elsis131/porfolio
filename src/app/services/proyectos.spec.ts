import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { Proyectos } from './proyectos';

describe('Proyectos', () => {
  let service: Proyectos;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    service = TestBed.inject(Proyectos);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should map the response object to a proyectos array', () => {
    const mockResponse = {
      proyectos: [{ id: 1, nombre: 'API' }],
    };

    let result: any[] | undefined;

    service.getProyectosList().subscribe((response) => {
      result = response;
    });

    const req = httpMock.expectOne('http://localhost:3000/proyectos');
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);

    expect(result).toEqual(mockResponse.proyectos);
  });
});
