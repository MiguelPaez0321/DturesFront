import { Component } from '@angular/core';
import { Menu } from '../menu/menu';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { PlanService } from '../../services/plan-service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { take } from 'rxjs';

@Component({
  selector: 'app-plan',
  standalone: true,
  imports: [CommonModule, Menu, ReactiveFormsModule],
  templateUrl: './plan.html',
  styleUrls: ['./plan.css']
})
export class Plan {
  user = 'Usuario';
  planList: any[] = [];
  planForm!: FormGroup;
  editablePlan: boolean = false;
  idPlan: string | null = null;

  constructor(
    private fb: FormBuilder,
    private planService: PlanService,
    private toastr: ToastrService,
    private router: Router
  ) {}

  ngOnInit() {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      this.router.navigate(['/']);
      return;
    }

    this.planForm = this.fb.group({
      nombre: [''],
      descripcion: [''],
      categoria: ['aventura'],
      subcategoria: [''],
      destinoPais: [''],
      destinoRegion: [''],
      destinoCiudad: [''],
      duracionDias: [0],
      duracionNoches: [0],
      fechaInicio: [''],
      fechaFin: [''],
      temporada: ['alta'],
      precioPorPersona: [0],
      estado: ['activo']
    });

    this.getAllPlans();
  }

  getAllPlans() {
    const token = localStorage.getItem("accessToken")!;
    this.planService.getAllPlans(token).subscribe(
      (data: any) => (this.planList = data)
    );
  }

  savePlan() {
    const token = localStorage.getItem("accessToken")!;

    const payload = {
      nombre: this.planForm.value.nombre,
      descripcion: this.planForm.value.descripcion,
      categoria: this.planForm.value.categoria,
      subcategoria: this.planForm.value.subcategoria
        ? this.planForm.value.subcategoria.split(',').map((s: string) => s.trim())
        : [],
      destino: {
        pais: this.planForm.value.destinoPais,
        region: this.planForm.value.destinoRegion,
        ciudad: this.planForm.value.destinoCiudad
          ? this.planForm.value.destinoCiudad.split(',').map((c: string) => c.trim())
          : []
      },
      duracion: {
        dias_totales: this.planForm.value.duracionDias,
        noches_totales: this.planForm.value.duracionNoches,
        fecha_inicio: this.planForm.value.fechaInicio,
        fecha_fin: this.planForm.value.fechaFin,
        temporada: this.planForm.value.temporada
      },
      precio: {
        precio_por_persona: this.planForm.value.precioPorPersona
      },
      estado: this.planForm.value.estado
    };

    if (this.editablePlan && this.idPlan) {
      this.planService.updatePlan(token, this.idPlan, payload).subscribe(() => {
        this.showMessage("Plan actualizado");
      });
    } else {
      this.planService.newPlan(token, payload).subscribe(() => {
        this.showMessage("Plan creado");
      });
    }
  }

  editPlan(id: string) {
    const token = localStorage.getItem("accessToken")!;
    this.idPlan = id;
    this.editablePlan = true;

    this.planService.getOnePlan(token, id).subscribe((data: any) => {
      this.planForm.patchValue({
        nombre: data.nombre,
        descripcion: data.descripcion,
        categoria: data.categoria,
        subcategoria: data.subcategoria.join(','),
        destinoPais: data.destino.pais,
        destinoRegion: data.destino.region,
        destinoCiudad: data.destino.ciudad.join(','),
        duracionDias: data.duracion.dias_totales,
        duracionNoches: data.duracion.noches_totales,
        fechaInicio: data.duracion.fecha_inicio,
        fechaFin: data.duracion.fecha_fin,
        temporada: data.duracion.temporada,
        precioPorPersona: data.precio.precio_por_persona,
        estado: data.estado
      });
    });
  }

  deletePlan(id: string) {
    const token = localStorage.getItem("accessToken")!;

    this.planService.deletePlan(token, id).subscribe(() => {
      this.showMessage("Plan eliminado");
    });
  }

  showMessage(msg: string) {
    this.toastr.success(msg, 'Clic para actualizar').onTap
      .pipe(take(1))
      .subscribe(() => window.location.reload());
  }

  toggleForm() {
    this.editablePlan = !this.editablePlan;
    if (!this.editablePlan) {
      this.planForm.reset();
      this.idPlan = null;
    }
  }
}
