package com.genesestudio.simulador;

import android.content.pm.ApplicationInfo;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

// Diz ao jogo se este é o app de teste (APK de depuração) ou a versão da loja.
// No app de teste os anúncios são sempre de teste, para a conta do AdMob não ser bloqueada.
@CapacitorPlugin(name = "Versao")
public class VersaoPlugin extends Plugin {
    @PluginMethod
    public void info(PluginCall call) {
        JSObject r = new JSObject();
        r.put("teste", (getContext().getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0);
        call.resolve(r);
    }
}
