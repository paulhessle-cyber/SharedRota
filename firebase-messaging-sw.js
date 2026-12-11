/* Shows the 9am alerts. Every push always shows a pop-up: iPhones cancel
   alerts for web apps that receive a push without showing one. */

self.addEventListener("install", function(){
    self.skipWaiting();
});

self.addEventListener("activate", function(event){
    event.waitUntil(self.clients.claim());
});

self.addEventListener("push", function(event){
    let payload = {};
    try{
        payload = event.data ? event.data.json() : {};
    }catch(e){
        payload = {};
    }

    const data = payload.data || {};
    const note = payload.notification || {};
    const title = data.title || note.title || "Rota";
    const options = {
        body: data.body || note.body || "",
        icon: "apple-touch-icon.png"
    };
    if(data.tag) options.tag = data.tag;

    event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", function(event){
    event.notification.close();
    event.waitUntil(
        self.clients.matchAll({type:"window", includeUncontrolled:true}).then(function(list){
            for(const c of list){
                if("focus" in c) return c.focus();
            }
            return self.clients.openWindow("./");
        })
    );
});
