import {ChangeDetectorRef, Component, inject, signal} from '@angular/core';
import {Router} from '@angular/router';
import {HttpClient} from '@angular/common/http';

@Component({
  selector: 'app-todo',
  imports: [],
  templateUrl: './todo.html',
  styleUrl: './todo.css'
})
export class Todo {

  router=inject(Router);
  cd=inject(ChangeDetectorRef)
  http = inject(HttpClient);
  items:any[]=[];
  error='';
  loading=false;
  showsno=false;
  isdisabled=false;
  protected readonly title = signal('Angular_app');
  showData() {
    this.error = '';
    this.loading = true;
    this.http.get<any[]>('http://localhost:8080/todos')
      .subscribe({
        next: (data) => {
          this.items = data;
          this.loading = false;
          this.cd.detectChanges();
          console.log(data);
        },
        error: () => {
          this.error = "Failed to load data";
          this.cd.detectChanges();
          this.loading = false;
          this.cd.detectChanges();
        }
      });
  }
  addData(){
    this.router.navigate(['add']);
    //this.cd.detectChanges();
  }
  deletesno(){
      this.showsno=true;
      this.isdisabled=true;
  }
  deleteData(id: string){
    this.isdisabled=false;
    this.showsno=false;
    const sno=Number(id)
    this.http.delete(`http://localhost:8080/todos/${sno}`).subscribe({
      next: () => {
        this.items = this.items.filter(item => item.sno !== id);
        console.log(`Data of ${sno} Deleted`);
      },
      error: () => {
        this.error = "Failed to delete data";
        console.log(this.error);
      }
    })
  }

}
