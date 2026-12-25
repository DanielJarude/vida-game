package br.vida.jogo;

import android.app.Activity;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.widget.Toast;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.OutputStream;

/**
 * O WebView do Android ignora o "baixar arquivo" do navegador. Aqui o arquivo (a vida exportada, a imagem do livro)
 * é gravado de verdade: em Downloads (Android 10+) ou onde a pessoa escolher (antes disso). Sem pedir permissão.
 */
@CapacitorPlugin(name = "Vida")
public class VidaPlugin extends Plugin {

    @PluginMethod
    public void salvar(PluginCall call) {
        String nome = call.getString("nome", "vida.json");
        String tipo = call.getString("tipo", "application/octet-stream");
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) {
            Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT);
            i.addCategory(Intent.CATEGORY_OPENABLE);
            i.setType(tipo);
            i.putExtra(Intent.EXTRA_TITLE, nome);
            startActivityForResult(call, i, "escolhido");
            return;
        }
        ContentResolver r = getContext().getContentResolver();
        Uri uri = null;
        try {
            ContentValues v = new ContentValues();
            v.put(MediaStore.MediaColumns.DISPLAY_NAME, nome);
            v.put(MediaStore.MediaColumns.MIME_TYPE, tipo);
            v.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);
            v.put(MediaStore.MediaColumns.IS_PENDING, 1);
            uri = r.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, v);
            gravar(r, uri, call.getString("dados", ""));
            v.clear();
            v.put(MediaStore.MediaColumns.IS_PENDING, 0);
            r.update(uri, v, null, null);
            pronto(call, "Salvo em Downloads: " + nome);
        } catch (Exception e) {
            if (uri != null) r.delete(uri, null, null);
            falhou(call, e);
        }
    }

    @ActivityCallback
    private void escolhido(PluginCall call, ActivityResult res) {
        if (call == null) return;
        Intent d = res.getData();
        if (res.getResultCode() != Activity.RESULT_OK || d == null || d.getData() == null) {
            avisar("O arquivo não foi salvo.");
            call.reject("cancelado");
            return;
        }
        try {
            gravar(getContext().getContentResolver(), d.getData(), call.getString("dados", ""));
            pronto(call, "Arquivo salvo.");
        } catch (Exception e) {
            falhou(call, e);
        }
    }

    private void gravar(ContentResolver r, Uri uri, String dados) throws Exception {
        try (OutputStream o = r.openOutputStream(uri)) {
            o.write(Base64.decode(dados, Base64.DEFAULT));
        }
    }

    private void pronto(PluginCall call, String texto) {
        avisar(texto);
        call.resolve(new JSObject());
    }

    private void falhou(PluginCall call, Exception e) {
        avisar("Não foi possível salvar o arquivo.");
        call.reject("falhou", e);
    }

    private void avisar(String texto) {
        getActivity().runOnUiThread(() -> Toast.makeText(getContext(), texto, Toast.LENGTH_LONG).show());
    }
}
