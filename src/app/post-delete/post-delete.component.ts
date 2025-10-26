import {Component, inject} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {HttpClient} from '@angular/common/http';
import {Router} from '@angular/router';

@Component({
  selector: 'post_delete',
  templateUrl: './post-delete.component.html',
  styleUrl: './post-delete.component.css',
  imports: [
    ReactiveFormsModule
  ]
})

export class PostDeleteComponent {
  router=inject(Router);
  http=inject(HttpClient);
  fb=new FormBuilder();
  postForm=this.fb.group({
    task:['',Validators.required],
    status:['',Validators.required]
  })
  onSubmit(){
    if (this.postForm.invalid) {
      alert('Enter task and status!'); // Show alert if name is empty
      return;
    }
  alert(JSON.stringify(this.postForm.value));
  this.http.post('http://localhost:8080/todos',this.postForm.value)
      .subscribe({next: (res:any) => {

        console.log(res);
      },
      error: (error:any) => {
        console.log(error);
      }
    });

  }
  home(){
    this.router.navigate(['/']);
  }
}
