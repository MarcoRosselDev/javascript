// import data from "./example.json" with { type: "json" };
/* si no le aplicamos el with {type: "json"} lanza el siguiete error:

node:internal/modules/esm/assert:110
        throw new ERR_IMPORT_ATTRIBUTE_MISSING(url, 'type', validType);
              ^

TypeError [ERR_IMPORT_ATTRIBUTE_MISSING]: Module "file:///c:/code/javascript/26/5_objects/example.json" needs an import attribute of "type: json"
    at validateAttributes (node:internal/modules/esm/assert:110:15)
    at defaultLoadSync (node:internal/modules/esm/load:163:3)
    at #loadAndMaybeBlockOnLoaderThread (node:internal/modules/esm/loader:806:12)
    at #loadSync (node:internal/modules/esm/loader:838:53)
    at ModuleLoader.load (node:internal/modules/esm/loader:787:26)
    at ModuleLoader.loadAndTranslate (node:internal/modules/esm/loader:498:31)
    at #getOrCreateModuleJobAfterResolve (node:internal/modules/esm/loader:564:36)
    at afterResolve (node:internal/modules/esm/loader:611:52)
    at ModuleLoader.getOrCreateModuleJob (node:internal/modules/esm/loader:617:12)
    at ModuleJob.syncLink (node:internal/modules/esm/module_job:276:33) {
  code: 'ERR_IMPORT_ATTRIBUTE_MISSING'
}

Node.js v24.21.0

asi que mejor recordar esta sintaxis para importar jsons
*/
import data from "./example.json" with { type: "json" };

// console.log(data["list of courses"]);

for (let i = 0; i < data["list of courses"].length; i++) {
    console.log(data["list of courses"][i]);
}
/* 
    Mathematics
    Physics
    Computer Science
*/