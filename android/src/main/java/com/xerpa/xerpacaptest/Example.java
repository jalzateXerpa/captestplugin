package com.xerpa.xerpacaptest;

import com.getcapacitor.Logger;

public class Example {

    public String echo(String value) {
        Logger.info("Echo", value);
        return value;
    }
}
