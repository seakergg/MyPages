const projects = [
  {id:"seakko",repo:"Seakk",fallback:"https://github.com/seakergg/Seakk/actions"},
  {id:"seakr",repo:"SeakR",fallback:"https://github.com/seakergg/SeakR/releases"},
  {id:"chase",repo:"Nova-AI",fallback:"https://github.com/seakergg/Nova-AI/actions"}
];
document.getElementById("year").textContent = new Date().getFullYear();
async function loadProject(project){
  const status=document.getElementById("status-"+project.id);
  const info=document.getElementById("release-"+project.id);
  const button=document.getElementById("download-"+project.id);
  try{
    const response=await fetch("https://api.github.com/repos/seakergg/"+project.repo+"/releases?per_page=10",{headers:{Accept:"application/vnd.github+json"}});
    if(!response.ok) throw new Error("GitHub API "+response.status);
    const releases=await response.json();
    const release=releases.find(item=>!item.draft && item.assets && item.assets.length);
    if(!release){
      status.textContent="Nincs kiadott verzió";status.className="status pending";
      info.textContent="Még nincs hivatalos, letölthető Release. A fejlesztői build-ek a GitHub Actions oldalon érhetők el.";
      button.href=project.fallback;button.textContent="Fejlesztői letöltések ↗";return;
    }
    const apk=release.assets.find(asset=>asset.name.toLowerCase().endsWith(".apk"));
    const asset=apk||release.assets[0];
    status.textContent=release.prerelease?"Előzetes verzió":"Elérhető";status.className="status "+(release.prerelease?"pending":"ready");
    const date=new Date(release.published_at||release.created_at).toLocaleDateString("hu-HU");
    info.textContent=(release.name||release.tag_name)+" · "+date+(release.prerelease?" · prerelease":"");
    button.href=asset.browser_download_url;button.textContent=(apk?"APK letöltése":"Letöltés: "+asset.name)+" ↗";
  }catch(error){
    status.textContent="GitHub-adatok nem elérhetők";status.className="status pending";
    info.textContent="A kiadások most nem tölthetők be automatikusan. Nyisd meg a projekt GitHub-oldalát.";
    button.href=project.fallback;button.textContent="Letöltési oldal ↗";
  }
}
projects.forEach(loadProject);