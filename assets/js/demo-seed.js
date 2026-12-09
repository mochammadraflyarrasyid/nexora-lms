/* NEXORA demo dataset: idempotent additive seeding. Existing user data is never cleared. */
(function(){
  'use strict';
  if(!window.NEXORA) return;
  if(localStorage.getItem('nexora_demo_seed_version')==='v4') return;
  const api=window.NEXORA;
  const get=k=>api.getCollection(k)||[];
  const set=(k,v)=>api.setCollection(k,v);
  const hasId=(rows,id)=>rows.some(x=>String(x.id)===String(id));
  const semesters=api.getSemesters();
  const lecturers=api.getLecturers();
  const lecturerIds=lecturers.map(x=>x.id);
  const lecturerById=id=>lecturers.find(x=>x.id===id);
  const programId=(api.getPrograms().find(p=>/teknik informatika/i.test(p.name||p.label||''))||{}).id||'prodi_ti';
  const courses=get('courses');
  const curriculum=[
    [1,[['IF101','Kalkulus I',3],['IF102','Algoritma dan Pemrograman I',3],['IF103','Basic Academic English',2],['IF104','Pengantar Teknologi Informasi',3],['IF105','Pendidikan Pancasila',2],['IF106','Pendidikan Agama',2]]],
    [2,[['IF201','Kalkulus II',3],['IF202','Struktur Data',3],['IF203','Pemrograman Berorientasi Objek',3],['IF204','Sistem Digital',3],['IF205','Bahasa Inggris II',2],['IF206','Kewarganegaraan',2]]],
    [3,[['IF301','Basis Data I',3],['IF302','Sistem Operasi',3],['IF303','Jaringan Komputer',3],['IF304','Analisis dan Perancangan Algoritma',3],['IF305','Statistika dan Probabilitas',3],['IF306','Rekayasa Perangkat Lunak',3]]],
    [4,[['IF401','Basis Data II',3],['IF402','Pemrograman Web I',3],['IF403','Interaksi Manusia dan Komputer',3],['IF404','Analisis dan Perancangan Sistem Informasi',3],['IF405','Metode Numerik',3],['IF406','Etika Profesi',2]]],
    [5,[['IF501','Kecerdasan Buatan',3],['IF502','Pemrograman Mobile',3],['IF503','Keamanan Informasi',3],['IF504','Data Mining',3],['IF505','Manajemen Proyek Teknologi Informasi',3],['IF506','Pemrograman Berorientasi Objek Lanjut',3]]],
    [6,[['IF601','Machine Learning',3],['IF602','Cloud Computing',3],['IF603','Internet of Things',3],['IF604','Data Warehouse',3],['IF605','Pengujian Perangkat Lunak',3],['IF606','Computer Vision',3]]]
  ];
  const courseRows=[];
  curriculum.forEach(([sem,items])=>items.forEach(([code,name,sks],i)=>{
    if(!courses.some(c=>String(c.code||'').toUpperCase()===code)){
      const lid=lecturerIds[(sem*2+i)%Math.max(lecturerIds.length,1)]||'';
      courseRows.push({id:'demo_course_'+code.toLowerCase(),code,name,semesterId:'sem_'+sem,programId,lecturerId:lid,sks,status:'Aktif',demoData:true});
    }
  }));
  if(!courses.some(c=>String(c.code||'').toUpperCase()==='IF801') && !courses.some(c=>/e-commerce/i.test(c.name||''))){
    courseRows.push({id:'demo_course_if801',code:'IF801',name:'E-Commerce',semesterId:'sem_8',programId,lecturerId:lecturerIds[0]||'',sks:3,status:'Aktif',demoData:true});
  }
  if(courseRows.length) set('courses',[...courses,...courseRows]);
  const allCourses=get('courses');
  const regulars=api.getRegulars();
  const regularId=(regulars.find(r=>/reguler a/i.test(r.name||r.label||''))||regulars[0]||{}).id||'reg_a';
  let classes=get('classes');
  const classRows=[];
  allCourses.forEach((c,i)=>{
    if(!classes.some(cl=>String(cl.courseId)===String(c.id))){
      const sem=semesters.find(s=>String(s.id)===String(c.semesterId));
      const n=sem?.semester||Number(String(c.code||'').match(/\d/)?.[0])||1;
      classRows.push({id:'demo_class_'+String(c.code||c.id).toLowerCase(),code:`S${n}-${c.code||('MK'+(i+1))}-A`,name:`Semester ${n} · Reguler A`,courseId:c.id,semesterId:c.semesterId,lecturerId:c.lecturerId||lecturerIds[i%Math.max(lecturerIds.length,1)]||'',regularId,capacity:40,status:'Aktif',demoData:true});
    }
  });
  if(classRows.length) set('classes',[...classes,...classRows]);
  classes=get('classes');
  const students=api.getStudents();
  const studentSample=students.slice(0,16);
  const dayNames=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
  const timeSlots=[['08:00','10:30'],['10:30','13:00'],['13:00','15:30'],['18:30','21:00']];
  const schedules=get('schedules'); const scheduleRows=[];
  classes.forEach((cl,i)=>{
    const c=allCourses.find(x=>String(x.id)===String(cl.courseId)); if(!c)return;
    const sem=semesters.find(x=>String(x.id)===String(c.semesterId)); const n=sem?.semester||1;
    const id='demo_schedule_'+String(c.code||c.id).toLowerCase();
    if(!hasId(schedules,id)){
      const l=lecturerById(cl.lecturerId);
      scheduleRows.push({id,classId:cl.id,className:cl.code,courseId:c.id,courseName:c.name,lecturerId:cl.lecturerId,lecturerName:l?.name||'Dosen NEXORA',day:dayNames[(n+i)%dayNames.length],startTime:timeSlots[i%timeSlots.length][0],endTime:timeSlots[i%timeSlots.length][1],room:`R-${100+(i%18)}`,status:'Aktif',demoData:true});
    }
  });
  if(scheduleRows.length)set('schedules',[...schedules,...scheduleRows]);
  const materials=get('materials'); const materialRows=[];
  allCourses.slice(0,18).forEach((c,i)=>{const id='demo_material_'+String(c.code||c.id).toLowerCase();if(!hasId(materials,id))materialRows.push({id,title:`Materi ${c.name} — Pertemuan ${i%8+1}`,courseId:c.id,courseName:c.name,week:i%8+1,type:['PDF','Dokumen','Video','Tautan'][i%4],url:'',description:`Materi pengantar dan pembahasan utama untuk ${c.name}. Data contoh untuk demonstrasi NEXORA LMS.`,status:'Aktif',demoData:true});});
  if(materialRows.length)set('materials',[...materials,...materialRows]);
  const assignments=get('assignments'); const assignmentRows=[];
  allCourses.slice(0,12).forEach((c,i)=>{const id='demo_assignment_'+String(c.code||c.id).toLowerCase();if(!hasId(assignments,id))assignmentRows.push({id,title:`Tugas ${i%3+1}: ${c.name}`,courseId:c.id,courseName:c.name,className:(classes.find(cl=>cl.courseId===c.id)||{}).code||'Reguler A',dueDate:new Date(Date.now()+(i+3)*86400000).toISOString().slice(0,10),description:`Kerjakan latihan dan unggah hasil melalui menu Pengumpulan. Data tugas simulasi.`,status:'Aktif',createdBy:'Dosen NEXORA',demoData:true});});
  if(assignmentRows.length)set('assignments',[...assignments,...assignmentRows]);
  const submissions=get('submissions'); const submissionRows=[];
  const allAssignments=get('assignments');
  allAssignments.slice(0,Math.min(18,allAssignments.length)).forEach((a,i)=>{const st=studentSample[i%Math.max(studentSample.length,1)];if(st){const id='demo_submission_'+i;if(!hasId(submissions,id))submissionRows.push({id,studentId:st.nim||st.id,studentName:st.name||'Mahasiswa NEXORA',assignmentId:a.id,assignmentTitle:a.title,submittedAt:new Date(Date.now()-(i%6)*86400000).toISOString().slice(0,10),fileUrl:'',fileName:'Contoh_Pengumpulan_'+(i+1)+'.pdf',status:['Dinilai','Dikumpulkan','Terlambat'][i%3],score:[85,90,78,88,92,80][i%6],feedback:'Contoh data pengumpulan untuk demonstrasi.',demoData:true});}});
  // Ensure the demo student account has visible submission records, too.
  const demoStudent=students.find(st=>String(st.nim)==='2301082001')||students[0];
  if(demoStudent)allAssignments.slice(0,3).forEach((a,i)=>{const id='demo_submission_student_'+i;if(!hasId(submissions,id)&&!submissionRows.some(r=>r.id===id))submissionRows.push({id,studentId:demoStudent.nim||demoStudent.id,studentName:demoStudent.name||'Mahasiswa NEXORA',assignmentId:a.id,assignmentTitle:a.title,submittedAt:new Date(Date.now()-(i+1)*86400000).toISOString().slice(0,10),fileUrl:'',fileName:'Contoh_Tugas_'+(i+1)+'.pdf',status:i===0?'Dinilai':'Dikumpulkan',score:i===0?88:'',feedback:'Data simulasi untuk akun mahasiswa demo.',demoData:true});});
  if(submissionRows.length)set('submissions',[...submissions,...submissionRows]);
  const exams=get('exams'); const examRows=[];
  allCourses.filter(c=>['sem_1','sem_3','sem_5','sem_7','sem_8'].includes(c.semesterId)).slice(0,10).forEach((c,i)=>{const id='demo_exam_'+String(c.code||c.id).toLowerCase();if(!hasId(exams,id))examRows.push({id,title:i%2?'UAS':'UTS',courseId:c.id,courseName:c.name,examDate:new Date(Date.now()+(i+7)*86400000).toISOString().slice(0,10),startTime:['08:00','10:30','13:00'][i%3],duration:90,type:i%2?'UAS':'UTS',status:'Terjadwal',room:`R-${201+i}`,demoData:true});});
  if(examRows.length)set('exams',[...exams,...examRows]);
  const grades=get('grades'); const gradeRows=[];
  const convertDemoGrade=score=>score>=86?['A',4]:score>=80?['A-',3.67]:score>=75?['B+',3.33]:score>=70?['B',3]:score>=60?['C+',2.5]:score>=50?['C',2]:score>=41?['D',1]:['E',0];
  allCourses.slice(0,8).forEach((c,i)=>studentSample.slice(0,8).forEach((st,j)=>{const id=`demo_grade_${String(c.code||c.id).toLowerCase()}_${st.id||st.nim}`;if(!hasId(grades,id)){const tugas=78+((i*3+j*2)%20),kehadiran=85+((i+j*2)%15),uts=75+((i*4+j*3)%22),uas=76+((i*5+j)%21),akhir=Math.round((tugas*.2+kehadiran*.1+uts*.3+uas*.4)*100)/100,[letter,point]=convertDemoGrade(akhir);gradeRows.push({id,studentId:st.nim||st.id,studentName:st.name||'Mahasiswa NEXORA',courseId:c.id,courseName:c.name,assignmentScore:tugas,attendanceScore:kehadiran,midtermScore:uts,finalScore:uas,finalGrade:akhir,score:akhir,letterGrade:letter,gradePoint:point,demoData:true});}}));
  if(gradeRows.length)set('grades',[...grades,...gradeRows]);
  // Migrate only generated demo grades to the new weighted formula; never alter manually entered records.
  const refreshedGrades=get('grades');let changedDemoGrades=false;refreshedGrades.forEach(g=>{if(g.demoData&&String(g.id||'').startsWith('demo_grade_')){if(g.attendanceScore===undefined)g.attendanceScore=90;if(g.finalScore>100)g.finalScore=100;const tugas=Number(g.assignmentScore)||0,attendance=Number(g.attendanceScore)||0,uts=Number(g.midtermScore)||0,uas=Number(g.finalScore)||0;const total=Math.round((tugas*.2+attendance*.1+uts*.3+uas*.4)*100)/100;const [letter,point]=convertDemoGrade(total);g.finalGrade=total;g.score=total;g.letterGrade=letter;g.gradePoint=point;changedDemoGrades=true;}});if(changedDemoGrades)set('grades',refreshedGrades);
  const attendance=get('attendance'); const attendanceRows=[];
  studentSample.slice(0,16).forEach((st,i)=>[0,1,2].forEach((d)=>{const id=`demo_attendance_${st.id||st.nim}_${d}`;if(!hasId(attendance,id))attendanceRows.push({id,studentId:st.nim||st.id,studentName:st.name||'Mahasiswa NEXORA',classId:classes[i%Math.max(classes.length,1)]?.id||'',date:new Date(Date.now()-(d+1)*86400000).toISOString().slice(0,10),status:(i+d)%19===0?'Alpha':(i+d)%11===0?'Terlambat':'Hadir',demoData:true});}));
  if(attendanceRows.length)set('attendance',[...attendance,...attendanceRows]);
  const announcements=get('notifications'); const announcementRows=[
    {id:'demo_notice_krs',title:'Informasi Pengisian KRS',audience:'Mahasiswa',publishDate:'2026-10-05',message:'Pastikan pengisian KRS semester Ganjil 2026/2027 dilakukan sesuai jadwal akademik.',status:'Terbit',demoData:true},
    {id:'demo_notice_class',title:'Perkuliahan Semester Ganjil',audience:'Semua',publishDate:'2026-10-06',message:'Mahasiswa dan dosen diharapkan memeriksa jadwal perkuliahan secara berkala.',status:'Terbit',demoData:true},
    {id:'demo_notice_task',title:'Pengumpulan Tugas',audience:'Mahasiswa',publishDate:'2026-10-08',message:'Unggah tugas sebelum tenggat waktu dan pastikan file dapat dibuka.',status:'Terbit',demoData:true},
    {id:'demo_notice_exam',title:'Persiapan Ujian',audience:'Semua',publishDate:'2026-10-09',message:'Periksa jadwal dan ketentuan ujian pada menu Ujian.',status:'Terbit',demoData:true},
    {id:'demo_notice_lecturer',title:'Pembaruan Nilai',audience:'Dosen',publishDate:'2026-10-10',message:'Dosen dapat memperbarui nilai mahasiswa melalui menu Nilai.',status:'Terbit',demoData:true}
  ].filter(n=>!hasId(announcements,n.id));
  if(announcementRows.length)set('notifications',[...announcements,...announcementRows]);
  // Attach lecturer ownership metadata to seeded academic records without replacing user data.
  const ownershipCollections=['materials','schedules','assignments','exams','grades'];
  ownershipCollections.forEach(collection=>{
    const rows=get(collection);let changed=false;
    rows.forEach(row=>{
      const course=allCourses.find(c=>String(c.id)===String(row.courseId)||String(c.name||'').toLowerCase()===String(row.courseName||'').toLowerCase());
      if(course){
        if(!row.lecturerId&&course.lecturerId){row.lecturerId=course.lecturerId;changed=true;}
        const lec=lecturerById(row.lecturerId||course.lecturerId);
        if(!row.lecturerName&&lec?.name){row.lecturerName=lec.name;changed=true;}
        if(collection==='assignments'&&!row.createdById&&row.lecturerId){row.createdById=row.lecturerId;row.createdBy=row.lecturerName||'Dosen NEXORA';changed=true;}
      }
    });
    if(changed)set(collection,rows);
  });
  const ownedAssignments=get('assignments');const ownedSubmissions=get('submissions');let submissionOwnershipChanged=false;
  ownedSubmissions.forEach(row=>{const assignment=ownedAssignments.find(a=>String(a.id)===String(row.assignmentId)||String(a.title||'')===String(row.assignmentTitle||''));if(assignment){if(!row.courseId&&assignment.courseId){row.courseId=assignment.courseId;submissionOwnershipChanged=true;}if(!row.lecturerId&&assignment.lecturerId){row.lecturerId=assignment.lecturerId;submissionOwnershipChanged=true;}}});
  if(submissionOwnershipChanged)set('submissions',ownedSubmissions);
  // Preserve all existing records and create default settings only when absent.
  if(!localStorage.getItem('nexora_ui_settings'))localStorage.setItem('nexora_ui_settings',JSON.stringify({campusName:'NEXORA LMS',semester:'Ganjil',academicYear:'2026/2027',adminName:'Administrator',accent:'#5146e5'}));
  localStorage.setItem('nexora_demo_seed_version','v4');
})();
